import React, { useState } from "react";
import CourseCard from "./CourseCard";
import { newLaunchCourses } from "../data/courses";
import TeacherImage from "../assets/instructor-img.jpg";

const teachers = [
  {
    id: 1,
    name: "Andy Brew",
    qualification: "M.Sc, B.Ed",
    experience: "15+ Years",
    students: "1000+ Students",
    subject: "Computer science",
    color: "bg-purple-500",
    image: TeacherImage,
  },
  {
    id: 2,
    name: "Andy Brew",
    qualification: "M.Sc, B.Ed",
    experience: "15+ Years",
    students: "1000+ Students",
    subject: "English",
    color: "bg-orange-400",
    image: TeacherImage,
  },
  {
    id: 3,
    name: "Andy Brew",
    qualification: "M.Sc, B.Ed",
    experience: "15+ Years",
    students: "1000+ Students",
    subject: "Early educator",
    color: "bg-pink-400",
    image: TeacherImage,
  },
  {
    id: 4,
    name: "Andy Brew",
    qualification: "M.Sc, B.Ed",
    experience: "15+ Years",
    students: "1000+ Students",
    subject: "Coding",
    color: "bg-green-500",
    image: TeacherImage,
  },
  {
    id: 5,
    name: "Andy Brew",
    qualification: "M.Sc, B.Ed",
    experience: "15+ Years",
    students: "1000+ Students",
    subject: "Computer science",
    color: "bg-blue-400",
    image: TeacherImage,
  },
];

function TopTeachers() {
  const [activeId, setActiveId] = useState();

  const visibleCourses = newLaunchCourses.slice(0, 4);

  return (
    <>
      <section className="py-20 space-y-10 bg-white text-center">
        <h2 className="text-4xl font-semibold mb-3">Learn from Top Teachers</h2>
        <p className="text-gray-500 mb-20">
          Expert instructors who make learning fun and engaging for every child
        </p>

        <div className="flex justify-center gap-16 md:gap-8 flex-wrap">
          {teachers.map((teacher) => {
            const isActive = activeId === teacher.id;

            return (
              <div
                key={teacher.id}
                onClick={() => setActiveId(teacher.id)}
                className={`
                relative cursor-pointer rounded-3xl px-6 pt-16 pb-6 w-57.5
                border transition-all duration-300 ease-out
                ${
                  isActive
                    ? `${teacher.color} text-white scale-105 shadow-xl`
                    : "bg-white text-gray-800 border-gray-200 hover:scale-105"
                }
              `}
              >
                {/* Avatar (ALWAYS visible) */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2">
                  <img
                    src={teacher.image}
                    alt={teacher.name}
                    className={`
                    w-24 h-24 rounded-full object-cover border-4 bg-white
                    transition-all duration-300
                    ${isActive ? "border-white" : "border-gray-300"}
                  `}
                  />
                </div>

                {/* Name */}
                <h3 className="font-semibold text-lg mt-4">{teacher.name}</h3>

                {/* Qualification */}
                <p
                  className={`text-sm ${
                    isActive ? "text-white/90" : "text-gray-500"
                  }`}
                >
                  {teacher.qualification} &nbsp; | &nbsp; {teacher.experience}
                </p>

                {/* Students */}
                <p
                  className={`text-sm mt-2 ${
                    isActive ? "text-white/90" : "text-gray-500"
                  }`}
                >
                  {teacher.students}
                </p>

                {/* Subject pill */}
                <span
                  className={`
                  inline-block mt-4 px-4 py-1 rounded-full text-xs font-medium
                  ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-gray-100 text-gray-700"
                  }
                `}
                >
                  {teacher.subject}
                </span>
              </div>
            );
          })}
        </div>
        <section>
          <div className="mx-auto px-12">
            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {visibleCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </div>
        </section>
      </section>
    </>
  );
}

export default TopTeachers;
