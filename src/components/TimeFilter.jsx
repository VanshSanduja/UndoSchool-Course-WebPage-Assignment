import { useState } from "react";
import CourseCard from "./CourseCard";

import MorningIcon from "../assets/morning.png";
import AfternoonIcon from "../assets/afternoon.png";
import EveningIcon from "../assets/evening.png";
import NightIcon from "../assets/night.png";

import { newLaunchCourses } from "../data/courses";

/* -------- TIME DATA -------- */
const timeSlots = [
  {
    id: 1,
    key: "morning",
    title: "Morning classes",
    time: "8am – 12pm",
    icon: MorningIcon,
    activeBg: "bg-orange-500",
    glow: "shadow-orange-300",
  },
  {
    id: 2,
    key: "afternoon",
    title: "Afternoon classes",
    time: "12pm – 4pm",
    icon: AfternoonIcon,
    activeBg: "bg-yellow-400",
    glow: "shadow-yellow-300",
  },
  {
    id: 3,
    key: "evening",
    title: "Evening classes",
    time: "4pm – 8pm",
    icon: EveningIcon,
    activeBg: "bg-indigo-500",
    glow: "shadow-indigo-300",
  },
  {
    id: 4,
    key: "late-evening",
    title: "Late evening classes",
    time: "8pm – 11pm",
    icon: NightIcon,
    activeBg: "bg-purple-600",
    glow: "shadow-purple-300",
  },
];

const TimeFilter = () => {
  const [activeTime, setActiveTime] = useState(timeSlots[0]);

  /* -------- FILTER COURSES -------- */
  const filteredCourses = newLaunchCourses.filter(
    (course) => course.timeSlot === activeTime.key,
  );

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-[#f5fffb]">
      {/* ---------------- HEADER ---------------- */}
      <div className="text-center mb-10 sm:mb-14 px-4">
        <h2 className="text-3xl sm:text-4xl md:font-light mb-3">
          Filter with Time
        </h2>
        <p className="text-gray-600 text-xl">
          Choose the perfect time that fits your child's schedule
        </p>
      </div>

      {/* ---------------- TIME CARDS ---------------- */}
      <div
        className="
      flex md:flex-row flex-col gap-4 sm:gap-6
      px-4
      md:max-w-6xl
      max-w-full
      mx-16  md:mx-auto
      overflow-x-auto
      sm:grid sm:grid-cols-2
      lg:grid-cols-4
      sm:overflow-visible
    "
      >
        {timeSlots.map((slot) => {
          const isActive = activeTime.id === slot.id;

          return (
            <button
              key={slot.id}
              onClick={() => setActiveTime(slot)}
              className={`
            relative
            min-w-[220px] sm:min-w-0
            h-[88px] sm:h-[96px] lg:h-[104px]
            rounded-2xl
            border
            px-5 sm:px-6
            flex items-center justify-between
            transition-all duration-300
            overflow-hidden
            ${
              isActive
                ? `${slot.activeBg} text-white shadow-lg ${slot.glow}`
                : "bg-white border-gray-200 hover:border-gray-300"
            }
          `}
            >
              {/* Text */}
              <div className="z-10 text-left">
                <p
                  className={`text-sm sm:text-base lg:text-lg font-medium ${isActive ? "text-white" : "text-gray-900"}`}
                >
                  {slot.title}
                </p>
                <span
                  className={`text-xs sm:text-sm ${isActive ? "text-white/90" : "text-gray-500"}`}
                >
                  {slot.time}
                </span>
              </div>

              {/* Icon animation */}
              <img
                src={slot.icon}
                alt={slot.title}
                className={`
              absolute right-4 sm:right-6
              w-8 h-8 sm:w-9 sm:h-9
              transition-all duration-500 ease-out
              ${isActive ? "bottom-5 sm:bottom-6 opacity-100" : "-bottom-6 opacity-30"}
            `}
              />
            </button>
          );
        })}
      </div>

      {/* ---------------- COURSES ---------------- */}
      <div className="mt-14 sm:mt-16 lg:mt-20 px-4">
        <div
          className="
        flex md:flex-row flex-col gap-6
        max-w-7xl mx-auto
        overflow-x-auto
        sm:grid sm:grid-cols-2
        lg:grid-cols-3
        sm:overflow-visible
      "
        >
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))
          ) : (
            <p className="text-center col-span-full text-gray-500">
              No courses available for this time slot
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default TimeFilter;
