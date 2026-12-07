
import React, { useEffect, useState, useCallback } from "react";
import RightSidebar from "../RightSidebar";
import Stories from "../Stories";
import axios from "axios";
import PostCard from "../PostCard";

const API_URL = "http://localhost:8090";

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

const DashBoardHome = () => {

  // GET JWT TOKEN
  const storedToken = localStorage.getItem("JWT_TOKEN");

  let token = storedToken;

  try {
    token = JSON.parse(storedToken);
  } catch {
    token = storedToken;
  }

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // FETCH ALL POSTS
  const fetchAllPost = useCallback(async () => {
    try {
      setLoading(true);

      const { data } = await axios.get(
        `${API_URL}/posts/allpost`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("ALL POSTS API RESPONSE:", data);

      const fetchedPosts = Array.isArray(data.userPost)
        ? data.userPost
        : [];

      const normalizedPosts = fetchedPosts.map((post) => ({
        ...post,

        caption: normalizeText(
          post.caption ?? post.description ?? post.text
        ),

        hashtags: normalizeText(post.hashtags),

        image:
          typeof post.image === "string"
            ? post.image
            : typeof post.imageUrl === "string"
              ? post.imageUrl
              : "",

        username:
          normalizeText(post.username || post.user?.username) ||
          "User",
      }));

      console.log("NORMALIZED POSTS:", normalizedPosts);

      setPosts([...normalizedPosts].reverse());

    } catch (error) {
      console.error(
        "Error fetching posts:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  // LOAD POSTS
  useEffect(() => {
    fetchAllPost();
  }, [fetchAllPost]);

  // EDIT POST
  const handleEditPost = async (postId, updatedData) => {
    try {
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          String(post._id || post.id) === String(postId)
            ? {
                ...post,
                caption: updatedData.caption,
                hashtags: updatedData.hashtags,
                image:
                  updatedData.imagePreview || post.image,
              }
            : post
        )
      );

      console.log("Post updated:", updatedData);

    } catch (error) {
      console.error("Error editing post:", error);
      throw error;
    }
  };

  // DELETE POST USING AXIOS.DELETE
  const handleDeletePost = async (postId) => {
    try {
      if (!postId) {
        console.error("Post ID is missing!");
        return;
      }

      console.log("Deleting post ID:", postId);

      // DELETE REQUEST TO BACKEND
      const response = await axios.delete(
        `${API_URL}/posts/${postId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("DELETE RESPONSE:", response.data);

      // REMOVE POST FROM REACT STATE AFTER SUCCESS
      if (
        response.status === 200 ||
        response.status === 204
      ) {
        setPosts((prevPosts) =>
          prevPosts.filter(
            (post) =>
              String(post._id || post.id) !== String(postId)
          )
        );

        console.log("Post deleted successfully!");
      }

    } catch (error) {
      console.error(
        "DELETE POST ERROR:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
        "Unable to delete post. Please try again."
      );
    }
  };

  return (
    <>
      <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8">

        <div className="max-w-312.5 mx-auto flex gap-8">

          {/* MAIN FEED */}
          <section className="w-full max-w-205 mx-auto xl:mx-0">

            {/* WELCOME */}
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome to TimePass 👋
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                See what's happening in your community today.
              </p>
            </div>

            {/* STORIES */}
            <Stories />

            {/* FEED HEADER */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Your Feed
              </h2>

              <button className="text-sm font-semibold text-purple-600">
                For you ▼
              </button>
            </div>

            {/* LOADING */}
            {loading && (
              <div className="text-center py-10">
                <p className="text-sm text-slate-400">
                  Loading posts...
                </p>
              </div>
            )}

            {/* POSTS */}
            {!loading && posts.length > 0 && (
              posts.map((post) => (
                <PostCard
                  key={post._id || post.id}
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))
            )}

            {/* EMPTY STATE */}
            {!loading && posts.length === 0 && (
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-slate-700">
                  No posts available
                </h3>

                <p className="text-sm text-slate-400 mt-2">
                  Create your first post and share something!
                </p>
              </div>
            )}

            {/* FEED FOOTER */}
            {!loading && posts.length > 0 && (
              <div className="text-center py-8">
                <p className="text-sm text-slate-400">
                  You're all caught up! 💜
                </p>
              </div>
            )}

          </section>

          {/* RIGHT SIDEBAR */}
          <RightSidebar />

        </div>
      </main>
    </>
  );
};

export default DashBoardHome;
 