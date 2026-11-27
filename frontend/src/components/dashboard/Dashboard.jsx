import { Heart, Home, MessageCircle, PlusSquare, Search, User } from 'lucide-react'
import React from 'react'
import RightSidebar from './RightSidebar'
import PostCard from './PostCard'
import Stories from './Stories'
import { Link } from 'react-router-dom'
import Sidebar from './Sidebar'

const Dashboard = () => {
    const posts = [
  {
    id: 1,
    name: "Rahul Sharma",
    username: "rahul_travels",
    avatar: "https://i.pravatar.cc/150?img=11",
    location: "Goa, India",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900",
    likes: "2,450",
    time: "2 hours ago",
    caption: "Life is better when you're near the ocean. 🌊☀️",
    comments: "View all 128 comments",
  },
  {
    id: 2,
    name: "Priya Patel",
    username: "priya_creates",
    avatar: "https://i.pravatar.cc/150?img=47",
    location: "Bangalore, India",
    image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=900",
    likes: "1,890",
    time: "4 hours ago",
    caption: "Finding beauty in the little things. 🌸✨",
    comments: "View all 86 comments",
  },
  {
    id: 3,
    name: "Arjun Kumar",
    username: "arjun_lifestyle",
    avatar: "https://i.pravatar.cc/150?img=13",
    location: "Manali, India",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900",
    likes: "3,210",
    time: "6 hours ago",
    caption: "Mountains are calling and I must go! 🏔️❤️",
    comments: "View all 204 comments",
  },
];



  return (
    <div className="min-h-screen bg-slate-50">

      {/* Desktop Sidebar */}
      <Sidebar/>

      {/* Top Navbar */}
      <header className="lg:ml-64 bg-white border-b border-slate-100
        sticky top-0 z-20">

        <div className="max-w-[1400px] mx-auto px-5 lg:px-8
          h-[72px] flex items-center justify-between">

          <Link to="/" className="lg:hidden text-2xl font-bold">
            Time<span className="text-pink-500">Pass</span>
          </Link>

          <div className="hidden sm:flex items-center gap-3
            bg-slate-100 rounded-xl px-4 py-3 w-72">
            <Search size={19} className="text-slate-400" />

            <input
              type="text"
              placeholder="Search people, posts..."
              className="bg-transparent outline-none text-sm w-full"
            />
          </div>

          <div className="flex items-center gap-3 ml-auto">

            {/* <button className="flex items-center gap-2
              bg-gradient-to-r from-purple-600 to-pink-500
              text-white px-4 py-2.5 rounded-xl text-sm
              font-semibold shadow-lg shadow-purple-500/20
              hover:shadow-purple-500/30 transition">

              <PlusSquare size={18} />
              <span className="hidden sm:inline">Create Post</span>
            </button> */}

            <button className="relative p-2 text-slate-600">
              <Heart size={22} />
              <span className="absolute top-1 right-1 w-2 h-2
                bg-pink-500 rounded-full" />
            </button>

            <img
              src="https://i.pravatar.cc/150?img=12"
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="lg:ml-64 px-4 sm:px-6 lg:px-8 py-8">

        <div className="max-w-[1250px] mx-auto flex gap-8 ">

          {/* Feed */}
          <section className="w-full max-w-[820px] mx-auto xl:mx-0 ">

            {/* Welcome */}
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-slate-900">
                Welcome to TimePass 👋
              </h1>

              <p className="text-sm text-slate-500 mt-1">
                See what's happening in your community today.
              </p>
            </div>

            {/* Stories */}
            <Stories />

            {/* Feed Header */}
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg font-bold text-slate-800">
                Your Feed
              </h2>

              <button className="text-sm font-semibold text-purple-600">
                For you ▼
              </button>
            </div>

            {/* Posts */}
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}

            <div className="text-center py-8">
              <p className="text-sm text-slate-400">
                You're all caught up! 💜
              </p>
            </div>
          </section>

          {/* Right Sidebar */}
          <RightSidebar />

        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-30
        bg-white border-t border-slate-100 px-5 py-3
        flex items-center justify-around">

        <button className="text-purple-600">
          <Home size={23} />
        </button>

        <button className="text-slate-500">
          <Search size={23} />
        </button>

        <button className="text-slate-500">
          <PlusSquare size={23} />
        </button>

        <button className="text-slate-500">
          <MessageCircle size={23} />
        </button>

        <button className="text-slate-500">
          <User size={23} />
        </button>
      </nav>

    </div>
  )
}

export default Dashboard