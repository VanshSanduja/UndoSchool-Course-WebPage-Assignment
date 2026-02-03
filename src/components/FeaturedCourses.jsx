import React, { useState, useEffect } from "react";
import CourseCard from "./CourseCard";
import { newLaunchCourses } from "../data/courses";
import RightArrow from "../assets/right-icon.png";

function FeaturedCourses() {
  const CARDS_PER_VIEW = 4;

  const getCardsPerView = () => {
  if (window.innerWidth >= 1024) return 4; // desktop
  if (window.innerWidth >= 768) return 2; // tablet
  return 1; // mobile
};

  const [currentIndex, setCurrentIndex] = useState(0);

  const [cardsPerView, setCardsPerView] = useState(getCardsPerView());

  const maxIndex = newLaunchCourses.length - cardsPerView;

   useEffect(() => {
      const handleResize = () => {
        setCardsPerView(getCardsPerView());
        setCurrentIndex(0);
      };
  
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const visibleCourses = newLaunchCourses.slice(
    currentIndex,
    currentIndex + cardsPerView,
  );

  return (
    <>
       <section className="py-20 bg-[#eaeaf8]">
        <div className="mx-auto px-4 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
            <div className="mx-auto flex flex-col space-y-3 justify-center text-center items-center">
              <h2 className="text-4xl md:font-thin">Featured Courses ⭐</h2>
              <p className="text-gray-500 text-xl md:text-2xl">
                Our most loved courses that kids adore
              </p>
            </div>
          </div>

          {/* Cards */}
          <div
            className="
    grid gap-6
    grid-cols-1
    sm:grid-cols-2
    lg:grid-cols-4
  "
          >
            {visibleCourses.map((course, index) => {
              const isFirstCard = index === 0 && currentIndex > 0;
              const isLastCard =
                index === visibleCourses.length - 1 && currentIndex < maxIndex;

              return (
                <div key={course.id} className="relative">
                  <CourseCard course={course} />

                  {/* LEFT ARROW (hide on mobile) */}
                  {isFirstCard && (
                    <button
                      onClick={handlePrev}
                      className="
             absolute top-1/2
            -left-4 lg:-left-5
            -translate-y-1/2
            w-10 h-10 lg:w-12 lg:h-12
            rounded-full
            bg-white/90 backdrop-blur
            shadow-lg
            flex items-center justify-center
            hover:scale-105 transition
            z-10
          "
                    >
                      <img
                        src={RightArrow}
                        alt="Previous"
                        className="w-4 h-4 lg:w-5 lg:h-5 rotate-180"
                      />
                    </button>
                  )}

                  {/* RIGHT ARROW */}
                  {isLastCard && (
                    <button
                      onClick={handleNext}
                      className="
            absolute top-1/2
            -right-4 lg:-right-5
            -translate-y-1/2
            w-10 h-10 lg:w-12 lg:h-12
            rounded-full
            bg-white/90 backdrop-blur
            shadow-lg
            flex items-center justify-center
            hover:scale-105 transition
            z-10
          "
                    >
                      <img
                        src={RightArrow}
                        alt="Next"
                        className="w-4 h-4 lg:w-5 lg:h-5"
                      />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default FeaturedCourses;
