import { useState, useEffect } from "react";
import CourseCard from "./CourseCard";
import { newLaunchCourses } from "../data/courses";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import RightArrow from "../assets/right-icon.png";

/* ---------------- AGE DATA ---------------- */
const ageGroups = [
  {
    label: "1–2 Years",
    color: "border-yellow-400 text-yellow-500 bg-yellow-50",
  },
  {
    label: "2–3 Years",
    color: "border-orange-400 text-orange-500 bg-orange-50",
  },
  { label: "3–4 Years", color: "border-pink-400 text-pink-500 bg-pink-50" },
  { label: "4–5 Years", color: "border-red-400 text-red-500 bg-red-50" },
  {
    label: "5–6 Years",
    color: "border-purple-400 text-purple-500 bg-purple-50",
  },
  {
    label: "6–7 Years",
    color: "border-indigo-400 text-indigo-500 bg-indigo-50",
  },
  {
    label: "7–8 Years",
    color: "border-fuchsia-400 text-fuchsia-500 bg-fuchsia-50",
  },
  { label: "8–9 Years", color: "border-pink-500 text-pink-600 bg-pink-50" },
  {
    label: "9–10 Years",
    color: "border-purple-500 text-purple-600 bg-purple-50",
  },
  { label: "10–11 Years", color: "border-rose-400 text-rose-500 bg-rose-50" },
  {
    label: "11–12 Years",
    color: "border-emerald-400 text-emerald-500 bg-emerald-50",
  },
  {
    label: "12–13 Years",
    color: "border-green-500 text-green-600 bg-green-50",
  },
  { label: "13–14 Years", color: "border-teal-400 text-teal-500 bg-teal-50" },
  { label: "14–15 Years", color: "border-lime-400 text-lime-600 bg-lime-50" },
  { label: "15–16 Years", color: "border-cyan-400 text-cyan-500 bg-cyan-50" },
  { label: "16–17 Years", color: "border-sky-400 text-sky-500 bg-sky-50" },
  { label: "17–18 Years", color: "border-blue-500 text-blue-600 bg-blue-50" },
  {
    label: "18–19 Years",
    color: "border-indigo-500 text-indigo-600 bg-indigo-50",
  },
  {
    label: "19–20 Years",
    color: "border-violet-500 text-violet-600 bg-violet-50",
  },
];

const CARDS_PER_VIEW = 4;

const getCardsPerView = () => {
  if (window.innerWidth >= 1024) return 4; // desktop
  if (window.innerWidth >= 768) return 2; // tablet
  return 1; // mobile
};

const AgeBasedCourses = () => {
  const [activeAge, setActiveAge] = useState(null);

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
    <section className="bg-white">
      {/* ---------------- AGE SELECTOR ---------------- */}
      <div className="py-16 text-center px-3">
        <h2 className="text-3xl md:font-thin mb-2">How Old Are You? 🎯</h2>
        <p className="text-gray-500 mb-10">
          Pick your age and find the perfect courses just for you ✨
        </p>

        {/* Mobile scroll, desktop wrap */}
        <div className="flex gap-4 max-w-6xl mx-auto px-4 overflow-x-auto md:flex-wrap md:justify-center">
          {ageGroups.map((age) => {
            const isActive = activeAge === age.label;

            return (
              <button
                key={age.label}
                onClick={() => setActiveAge(age.label)}
                className={`
                  whitespace-nowrap px-4 py-3 rounded-xl border-2 text-sm font-medium
                  transition-all duration-300
                  ${
                    isActive
                      ? age.color
                      : "border-gray-200 text-gray-600 bg-white"
                  }
                  hover:scale-105
                `}
              >
                {age.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* ---------------- NEW LAUNCHES ---------------- */}
      <section className="py-20 bg-[#eaeaf8]">
        <div className="md:mx-auto px-4 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
            <div className="mx-auto flex flex-col space-y-3 justify-center text-center items-center">
              <h2 className="text-4xl md:font-thin">New Launches ⭐</h2>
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
    </section>
  );
};

export default AgeBasedCourses;
