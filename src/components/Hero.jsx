import heroLeft from "../assets/hero-left-image.png";
import heroRight from "../assets/hero-right-image.png";
import RatingIcon from "../assets/rating-icon.gif";
import HappyIcon from "../assets/happy-icon.gif";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-r from-[#2D0B59] to-[#5B1FA6]">
      <div className="mx-auto px-6 py-30 flex items-center justify-center relative">
        {/* Left Image */}
        <img
          src={heroLeft}
          alt="Student"
          className="hidden lg:block absolute left-0 bottom-0 w-85"
        />

        {/* Right Image */}
        <img
          src={heroRight}
          alt="Student"
          className="hidden lg:block absolute right-0 bottom-0 w-115"
        />

        {/* Content */}
        <div className="text-center max-w-3xl z-10">
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight hero-title">
            Learn a New Skill <br />
            <span className="text-yellow-400">
              Everyday, Anytime, and Anywhere.
            </span>
          </h1>

          {/* Search */}
          <div className="mt-10 flex items-center bg-white rounded-full p-2 shadow-lg">
            <input
              type="text"
              placeholder="What do you want to learn today?"
              className="flex-1 px-4 py-2 outline-none rounded-full text-gray-700"
            />
            <button className="bg-linear-to-r from-purple-600 to-pink-500 text-white px-6 py-2 rounded-full">
              Search
            </button>
          </div>
        </div>

        {/* Floating Badges */}
        <div className="hidden lg:flex flex-col gap-3 absolute left-50 top-10">
          <Badge title="500+" subtitle="Courses" />
        </div>
        <div className="hidden lg:flex flex-col gap-4 absolute left-56 bottom-3">
          <Badge title="4.9" subtitle="Rating" icon={RatingIcon} />
        </div>

        <div className="hidden lg:block absolute right-20 top-24">
          <Badge title="10k+" subtitle="Happy kids" icon={HappyIcon} />
        </div>
      </div>
    </section>
  );
};

const Badge = ({ title, subtitle, icon }) => (
  <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm text-white px-5 py-3 rounded-full">
    {/* Icon (Image-based) */}
    {icon && <img src={icon} alt={subtitle} className="w-10 h-10" />}

    {/* Text */}
    <div>
      <p className="text-xl font-bold leading-tight">{title}</p>
      <p className="text-lg opacity-80">{subtitle}</p>
    </div>
  </div>
);

export default Hero;
