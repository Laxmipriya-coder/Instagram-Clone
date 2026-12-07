import React from 'react'

const Stories = () => {
  const stories = [
    { name: "Your Story", image: "https://i.pinimg.com/736x/16/08/31/1608316ba56b6899c13b19f18bcd85ce.jpg", own: true },
    { name: "Rahul", image: "https://i.pravatar.cc/150?img=11" },
    { name: "Priya", image: "https://i.pravatar.cc/150?img=47" },
    { name: "Arjun", image: "https://i.pravatar.cc/150?img=13" },
    { name: "Sneha", image: "https://i.pravatar.cc/150?img=44" },
    { name: "Karan", image: "https://i.pravatar.cc/150?img=15" },
    { name: "Ananya", image: "https://i.pravatar.cc/150?img=45" }
  ];
  return (
    <div className="bg-white rounded-2xl border border-slate-100
      p-5 mb-6 overflow-hidden">

      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bold text-slate-800">Stories</h2>
        <button className="text-sm text-purple-600 font-semibold">
          Watch all
        </button>
      </div>

      <div className="flex gap-5 overflow-x-auto pb-2">
        {stories.map((story) => (
          <div key={story.name}
            className="flex flex-col items-center gap-2 min-w-16.25 cursor-pointer">

            <div className={`w-16.5 h-16.5 rounded-full p-0.75
              ${story.own
                ? "bg-slate-200"
                : "bg-linear-to-tr from-purple-600 via-pink-500 to-orange-400"}`}>

              <div className="bg-white rounded-full p-0.75 w-full h-full">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>

            <span className="text-xs text-slate-600 truncate max-w-17.5">
              {story.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories