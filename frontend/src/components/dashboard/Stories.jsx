
import React, { useState } from 'react';

const Stories = () => {
  const stories = [
    {
      name: "Your Story",
      image: "https://i.pinimg.com/736x/16/08/31/1608316ba56b6899c13b19f18bcd85ce.jpg",
      own: true
    },
    { name: "Rahul", image: "https://i.pravatar.cc/150?img=11" },
    { name: "Priya", image: "https://i.pravatar.cc/150?img=47" },
    { name: "Arjun", image: "https://i.pravatar.cc/150?img=13" },
    { name: "Sneha", image: "https://i.pravatar.cc/150?img=44" },
    { name: "Karan", image: "https://i.pravatar.cc/150?img=15" },
    { name: "Ananya", image: "https://i.pravatar.cc/150?img=45" }
  ];

  const [activeStory, setActiveStory] = useState(null);

  const nextStory = () => {
    if (activeStory < stories.length - 1) {
      setActiveStory(activeStory + 1);
    } else {
      setActiveStory(null);
    }
  };

  const previousStory = () => {
    if (activeStory > 0) {
      setActiveStory(activeStory - 1);
    }
  };

  return (
    <>
      {/* Stories Section */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 mb-6 overflow-hidden">

        <div className="flex items-center justify-between mb-5">
          <h2 className="font-bold text-slate-800">Stories</h2>
          <button className="text-sm text-purple-600 font-semibold">
            Watch all
          </button>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-2">
          {stories.map((story, index) => (
            <div
              key={story.name}
              onClick={() => setActiveStory(index)}
              className="flex flex-col items-center gap-2 min-w-16 cursor-pointer"
            >
              <div className={`w-16 h-16 rounded-full p-0.75 ${
                story.own
                  ? "bg-slate-200"
                  : "bg-linear-to-tr from-purple-600 via-pink-500 to-orange-400"
              }`}>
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

      {/* Full Screen Story Viewer */}
      {activeStory !== null && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">

          <div className="relative w-full max-w-md h-full md:h-[90vh] bg-slate-900 md:rounded-2xl overflow-hidden">

            {/* Progress Bars */}
            <div className="absolute top-3 left-3 right-3 z-20 flex gap-1">
              {stories.map((story, index) => (
                <div key={story.name} className="h-1 flex-1 bg-white/40 rounded-full">
                  <div className={`h-full rounded-full ${
                    index <= activeStory ? "bg-white" : ""
                  }`} />
                </div>
              ))}
            </div>

            {/* User Info */}
            <div className="absolute top-7 left-4 right-4 z-20 flex items-center justify-between">

              <div className="flex items-center gap-2">
                <img
                  src={stories[activeStory].image}
                  className="w-9 h-9 rounded-full object-cover border border-white"
                  alt=""
                />
                <span className="text-white font-semibold text-sm">
                  {stories[activeStory].name}
                </span>
              </div>

              <button
                onClick={() => setActiveStory(null)}
                className="text-white text-3xl"
              >
                &times;
              </button>
            </div>

            {/* Story Image */}
            <img
              src={stories[activeStory].image}
              alt="Story"
              className="w-full h-full object-cover"
            />

            {/* Previous and Next Click Areas */}
            <div className="absolute inset-0 flex">
              <button
                onClick={previousStory}
                className="w-1/2 h-full"
                aria-label="Previous story"
              />

              <button
                onClick={nextStory}
                className="w-1/2 h-full"
                aria-label="Next story"
              />
            </div>

          </div>
        </div>
      )}
    </>
  );
};

export default Stories;
