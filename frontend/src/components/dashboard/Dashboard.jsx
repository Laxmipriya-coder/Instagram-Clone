import { Heart, Home, MessageCircle, PlusSquare, Search, User } from 'lucide-react'
import React from 'react'
import RightSidebar from './RightSidebar'
import PostCard from './PostCard'
import Stories from './Stories'
import { Link, Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import { useState } from 'react'
import axios from "axios"
import { useEffect } from 'react'

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Desktop Sidebar */}
      <Sidebar />

      {/* Top Navbar */}
      <header className="lg:ml-64 bg-white border-b border-slate-100
        sticky top-0 z-20">

        <div className="max-w-350 mx-auto px-5 lg:px-8
          h-18 flex items-center justify-between">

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



            <button className="relative p-2 text-slate-600">
              <Heart size={22} />
              <span className="absolute top-1 right-1 w-2 h-2
                bg-pink-500 rounded-full" />
            </button>

            <img
              src="https://i.pinimg.com/736x/16/08/31/1608316ba56b6899c13b19f18bcd85ce.jpg"
              alt="Profile"
              className="w-9 h-9 rounded-full object-cover cursor-pointer"
            />
          </div>
        </div>
      </header>

      <Outlet />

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