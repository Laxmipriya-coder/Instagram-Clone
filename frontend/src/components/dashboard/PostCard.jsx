
import React, { useState, useEffect } from "react";

import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Send,
  Pencil,
  Trash2,
  X,
  ImagePlus,
  Link,
  Save,
} from "lucide-react";

// Safely convert API values into strings
const normalizeText = (value) => {
  if (typeof value === "string") return value;

  if (typeof value === "number") return String(value);

  if (Array.isArray(value)) {
    return value
      .filter(
        (item) =>
          typeof item === "string" ||
          typeof item === "number"
      )
      .join(" ");
  }

  return "";
};

const PostCard = ({ post, onDelete, onEdit }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [saving, setSaving] = useState(false);

  // Normalize post data
  const postCaption = normalizeText(
    post.caption ?? post.description ?? post.text
  );

  const postHashtags = normalizeText(post.hashtags);

  const postImage =
    typeof post.image === "string"
      ? post.image
      : typeof post.imageUrl === "string"
        ? post.imageUrl
        : "";

  const username =
    normalizeText(post.username || post.user?.username) || "User";

  const postId = post._id || post.id;

  // Form states
  const [caption, setCaption] = useState(postCaption);
  const [hashtags, setHashtags] = useState(postHashtags);
  const [imageUrl, setImageUrl] = useState(postImage);
  const [imagePreview, setImagePreview] = useState(postImage);
  const [imageFile, setImageFile] = useState(null);

  // Sync states when post changes
  useEffect(() => {
    setCaption(
      normalizeText(
        post.caption ?? post.description ?? post.text
      )
    );

    setHashtags(normalizeText(post.hashtags));

    const image =
      typeof post.image === "string"
        ? post.image
        : typeof post.imageUrl === "string"
          ? post.imageUrl
          : "";

    setImageUrl(image);
    setImagePreview(image);
    setImageFile(null);
  }, [post]);

  // Cleanup uploaded image preview
  useEffect(() => {
    return () => {
      if (imagePreview?.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Open Edit Modal
  const handleEdit = () => {
    setCaption(postCaption);
    setHashtags(postHashtags);
    setImageUrl(postImage);
    setImagePreview(postImage);
    setImageFile(null);

    setShowEditModal(true);
    setShowMenu(false);
  };

  // Change Image URL
  const handleImageUrlChange = (e) => {
    const url = e.target.value;

    setImageUrl(url);
    setImagePreview(url);
    setImageFile(null);
  };

  // Upload Image
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      e.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setImageFile(file);
    setImageUrl("");
    setImagePreview(previewUrl);

    e.target.value = "";
  };

  // Save Edited Post
  const handleSave = async () => {
    const cleanCaption = normalizeText(caption).trim();
    const cleanHashtags = normalizeText(hashtags).trim();

    if (!cleanCaption) {
      alert("Please enter a caption.");
      return;
    }

    if (!imagePreview) {
      alert("Please provide an image URL or upload an image.");
      return;
    }

    if (typeof onEdit !== "function") {
      console.error("onEdit function is missing.");
      return;
    }

    try {
      setSaving(true);

      await onEdit(postId, {
        caption: cleanCaption,
        hashtags: cleanHashtags,
        imageFile,
        imageUrl: imageFile ? "" : imageUrl.trim(),
        imagePreview,
      });

      setShowEditModal(false);
    } catch (error) {
      console.error("Error updating post:", error);
      alert("Unable to update post.");
    } finally {
      setSaving(false);
    }
  };

  // Delete Post
  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this post?"
    );

    if (!confirmDelete) {
      setShowMenu(false);
      return;
    }

    try {
      if (typeof onDelete === "function") {
        await onDelete(postId);
      }
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("Unable to delete post.");
    }

    setShowMenu(false);
  };

  return (
    <>
      {/* POST CARD */}
      <article className="bg-white rounded-2xl border border-slate-100 mb-6 overflow-hidden shadow-sm">

        {/* POST HEADER */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <img
              src={post.user_profile || post.user?.profileImage || ""}
              alt={username}
              className="w-11 h-11 rounded-full object-cover"
            />

            <div>
              <h3 className="text-sm font-bold text-slate-800">
                {username}
              </h3>

              <p className="text-xs text-slate-400">
                {normalizeText(post.location)}
              </p>
            </div>
          </div>

          {/* MORE OPTIONS */}
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="text-slate-500 hover:text-purple-600"
            >
              <MoreHorizontal size={23} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-8 w-36 bg-white rounded-xl shadow-lg border border-slate-100 z-30 overflow-hidden">

                <button
                  onClick={handleEdit}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-slate-700 hover:bg-purple-50"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={handleDelete}
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm text-red-500 hover:bg-red-50"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>
            )}
          </div>
        </div>

        {/* POST IMAGE */}
        {postImage && (
          <div className="bg-slate-100">
            <img
              src={postImage}
              alt="Post"
              className="w-full aspect-square object-contain"
            />
          </div>
        )}

        {/* POST CONTENT */}
        <div className="p-4">

          {/* POST ACTIONS */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-5">
              <button className="text-slate-700 hover:text-pink-500 transition">
                <Heart size={24} />
              </button>

              <button className="text-slate-700 hover:text-purple-600">
                <MessageCircle size={24} />
              </button>

              <button className="text-slate-700 hover:text-purple-600">
                <Send size={23} />
              </button>
            </div>

            <button className="text-slate-700 hover:text-purple-600">
              <Bookmark size={23} />
            </button>
          </div>

          {/* LIKES */}
          <p className="text-sm font-bold text-slate-800 mb-2">
            {normalizeText(post.likes) || "0"} likes
          </p>

          {/* CAPTION */}
          {postCaption.trim().length > 0 && (
            <p className="text-sm text-slate-700 mt-2 whitespace-pre-wrap wrap-break-words">
              <span className="font-bold mr-2">
                {username}
              </span>

              {postCaption}
            </p>
          )}

          {/* HASHTAGS */}
          {postHashtags.trim().length > 0 && (
            <p className="text-sm text-blue-600 mt-2 wrap-break-words">
              {postHashtags}
            </p>
          )}

          {/* COMMENTS */}
          <p className="text-sm text-slate-400 mt-2">
            {normalizeText(post.comments) || "View comments"}
          </p>

          {/* TIME */}
          <p className="text-[11px] text-slate-400 mt-3 uppercase">
            {normalizeText(post.time)}
          </p>

          {/* ADD COMMENT */}
          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-100">
            <input
              type="text"
              placeholder="Add a comment..."
              className="flex-1 text-sm outline-none bg-transparent"
            />

            <button className="text-sm font-semibold text-purple-600">
              Post
            </button>
          </div>

        </div>
      </article>

      {/* EDIT POST MODAL */}
      {showEditModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xl"
          onClick={(e) => {
            if (e.target === e.currentTarget && !saving) {
              setShowEditModal(false);
            }
          }}
        >
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/20 bg-slate-900/95 shadow-2xl">

            {/* MODAL HEADER */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Edit Your Post
                </h2>

                <p className="text-sm text-purple-200/70 mt-1">
                  Make your moment perfect ✨
                </p>
              </div>

              <button
                disabled={saving}
                onClick={() => setShowEditModal(false)}
                className="p-2 rounded-full bg-white/10 text-white hover:bg-red-500/30"
              >
                <X size={22} />
              </button>
            </div>

            {/* EDIT FORM */}
            <div className="p-6 space-y-6">

              {/* IMAGE PREVIEW */}
              <div>
                <label className="text-sm font-semibold text-white mb-3 block">
                  Post Image
                </label>

                <div className="rounded-2xl overflow-hidden border border-white/20 bg-black/30">
                  {imagePreview ? (
                    <img
                      src={imagePreview}
                      alt="Post preview"
                      className="w-full max-h-72 object-contain"
                    />
                  ) : (
                    <div className="h-48 flex items-center justify-center text-white/50">
                      No image selected
                    </div>
                  )}
                </div>
              </div>

              {/* IMAGE URL */}
              <div>
                <label className="text-sm font-semibold text-white mb-2 flex items-center gap-2">
                  <Link size={16} />
                  Image URL
                </label>

                <input
                  type="url"
                  value={imageUrl}
                  disabled={saving}
                  onChange={handleImageUrlChange}
                  placeholder="https://example.com/image.jpg"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-purple-400"
                />
              </div>

              {/* UPLOAD IMAGE */}
              <div>
                <label className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-dashed border-purple-300/50 bg-purple-500/10 text-purple-100 cursor-pointer hover:bg-purple-500/20">
                  <ImagePlus size={19} />

                  <span className="text-sm font-semibold">
                    Upload New Image
                  </span>

                  <input
                    type="file"
                    accept="image/*"
                    disabled={saving}
                    onChange={handleImageChange}
                    className="hidden"
                  />
                </label>
              </div>

              {/* CAPTION */}
              <div>
                <label className="text-sm font-semibold text-white mb-2 block">
                  Caption
                </label>

                <textarea
                  value={caption}
                  disabled={saving}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={4}
                  placeholder="Write your caption..."
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-purple-400 resize-none"
                />
              </div>

              {/* HASHTAGS */}
              <div>
                <label className="text-sm font-semibold text-white mb-2 block">
                  Hashtags
                </label>

                <input
                  type="text"
                  value={hashtags}
                  disabled={saving}
                  onChange={(e) => setHashtags(e.target.value)}
                  placeholder="#travel #nature #memories"
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-purple-400"
                />

                <p className="text-xs text-purple-100/60 mt-2">
                  Separate hashtags with spaces.
                </p>
              </div>

            </div>

            {/* MODAL FOOTER */}
            <div className="flex justify-end gap-3 p-6 border-t border-white/10">
              <button
                disabled={saving}
                onClick={() => setShowEditModal(false)}
                className="px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20"
              >
                Cancel
              </button>

              <button
                disabled={saving}
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-purple-600 to-blue-600 text-white font-semibold disabled:opacity-50"
              >
                <Save size={18} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default PostCard;
