import cartIcon from "../assets/cart.png";
import { FiClock } from "react-icons/fi";
import { FiUser } from "react-icons/fi";
import { FaRupeeSign } from "react-icons/fa";
import InstructorImg from "../assets/course-instructor.jpg";

const CourseCard = ({ course }) => {
  return (
    <div className="bg-white rounded-2xl border border-gray-400 hover:shadow-2xl hover:border-blue-500 hover:border w-auto">
      {/* Image */}
      <div className="relative p-2">
        <img
          src={course.image}
          alt={course.title}
          className="rounded-t-2xl w-full h-45 object-cover"
        />

        {course.tag && (
          <span className="absolute top-3 left-3 bg-orange-400 text-white text-xs font-semibold px-3 py-1 rounded-full">
            {course.tag}
          </span>
        )}
      </div>

      <h1 className="text-lg md:font-thin px-4 pt-2">{course.name}</h1>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Rating */}
        <div className="flex items-center gap-1 text-xs text-gray-500">
          ⭐<span>{course.rating}</span>
          <span>• {course.learners}</span>
        </div>

        {/* Tags */}
        <div className="flex gap-2 text-xs">
          <span className="border px-2 py-1 rounded-full bg-blue-100 text-black border-blue-400">English</span>
          <span className="border px-2 py-1 rounded-full bg-red-100 text-black border-red-400">
            Intermediate
          </span>
          <span className="border px-2 py-1 rounded-full bg-yellow-100 text-black border-yellow-400">
            {course.classes}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-sm leading-snug line-clamp-2">
          {course.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-gray-500 line-clamp-2">
          {course.description}
        </p>

        {/* Instructor */}
        <p className="text-xs text-gray-500 font-bold mt-1">
          <img src={InstructorImg} alt="Instructor" className="w-5 h-5 inline mr-2 rounded-full" />
          By: {course.instructor}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between text-xs pt-2">
          <div className="flex items-center gap-1">
            <FiUser className="text-sm" />
            <span>{course.age}</span>
          </div>
          <span className="h-4 w-px bg-gray-300 mx-2" />
          <div className="flex items-center gap-1">
            <FiClock className="text-sm" />
            <span>{course.lessons}</span>
          </div>
          <span className="h-4 w-px bg-gray-300 mx-2" />
          <div className="flex items-center gap-1 font-medium text-gray-800">
            <FaRupeeSign className="text-sm" />
            <span>{course.price}</span>
          </div>
          <span className="h-4 w-px bg-gray-300 mx-2" />
          <button className="p-2 rounded-full border hover:bg-gray-100">
            <img src={cartIcon} alt="add to cart" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
