import React from "react";
import CourseCard from "./CourseCard";
import { newLaunchCourses } from "../data/courses";
import LeftVector from "../assets/left-vector.png";
import RightVector from "../assets/right-vector.png";

function Webinar() {
  const visibleCourses = newLaunchCourses.slice(0, 4);
  return (
    <div className="py-16 bg-[#f8f8ff]">
      <div className="mx-auto px-4 sm:px-8 lg:px-12">
        <div className="flex my-8 justify-around items-center">
          <img src={LeftVector} alt="Left Vector" className="hidden md:block" />
          <h2 className="text-4xl font-bold text-center">
            Webinar starting within 24 hrs
          </h2>
          <img src={RightVector} alt="Right Vector" className="hidden md:block" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Webinar;
