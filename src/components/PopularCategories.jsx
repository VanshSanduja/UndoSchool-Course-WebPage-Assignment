import { useState } from "react";
import CourseCard from "./CourseCard";
import { newLaunchCourses } from "../data/courses";

import CodingIcon from "../assets/coding.png";
import SpeakingIcon from "../assets/public-speaking.png";
import ChessIcon from "../assets/chess.png";
import HomeworkIcon from "../assets/book.png";
import AppIcon from "../assets/mobile.png";

/* -------- CATEGORY DATA -------- */
const categories = [
  {
    id: 1,
    title: "Coding",
    icon: CodingIcon,
    activeBg: "bg-orange-500",
    glow: "shadow-orange-300",
  },
  {
    id: 2,
    title: "Public speaking",
    icon: SpeakingIcon,
    activeBg: "bg-green-700",
    glow: "shadow-green-300",
  },
  {
    id: 3,
    title: "Chess",
    icon: ChessIcon,
    activeBg: "bg-yellow-500",
    glow: "shadow-yellow-300",
  },
  {
    id: 4,
    title: "Home work help",
    icon: HomeworkIcon,
    activeBg: "bg-blue-500",
    glow: "shadow-blue-300",
  },
  {
    id: 5,
    title: "App building",
    icon: AppIcon,
    activeBg: "bg-red-500",
    glow: "shadow-red-300",
  },
];

const PopularCategories = () => {
  const [activeId, setActiveId] = useState();

  const visibleCourses = newLaunchCourses.slice(0, 4);

  return (
    <section className="py-20 bg-white">
      {/* Heading */}
      <div className="text-center mb-14 px-4">
        <h2 className="text-4xl md:font-light mb-4">Popular Categories</h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Pick what you love most! These categories have everything you need to
          learn something awesome ✨
        </p>
      </div>

      {/* Cards */}
      <div
        className="
    flex flex-col gap-4
    px-4 sm:px-6 lg:px-16
    max-w-7xl mx-auto
    overflow-x-auto
    md:grid md:grid-cols-3 lg:grid-cols-5
    md:overflow-visible
  "
      >
        {categories.map((item) => {
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveId(item.id)}
              className={`
          min-w-[200px] md:min-w-0
          h-[96px] md:h-[110px]
          rounded-2xl
          border
          flex items-center justify-between
          gap-4 px-5
          transition-all duration-300
          ${
            isActive
              ? `
                ${item.activeBg || "bg-gray-100"}
                text-white shadow-lg
                md:scale-110
                ${item.glow || "shadow-gray-300"}
              `
              : "bg-white border-gray-200 hover:border-gray-300"
          }
        `}
            >
              {/* Title */}
              <span
                className={`
            text-base md:text-lg font-medium
            ${isActive ? "text-white" : "text-gray-800"}
          `}
              >
                {item.title}
              </span>

              {/* Icon */}
              <img
                src={item.icon}
                alt={item.title}
                className="
            w-24 h-24
            object-contain
          md:mb-16"
              />
            </button>
          );
        })}
      </div>
      <section>
        <div className="mx-auto my-16 px-12">
          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </section>
  );
};

export default PopularCategories;
