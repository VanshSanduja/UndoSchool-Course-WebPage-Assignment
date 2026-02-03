import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AgeBasedCourses from "./components/AgeBasedCourses";
import FeaturedCourses from "./components/FeaturedCourses";
import TopTeachers from "./components/TopTeachers";
import Webinar from "./components/Webinar";
import PopularCategories from "./components/PopularCategories";
import TimeFilter from "./components/TimeFilter";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <AgeBasedCourses />
      <FeaturedCourses />
      <TopTeachers />
      <Webinar />
      <PopularCategories />
      <TimeFilter />
    </>
  );
}

export default App;
