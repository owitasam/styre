import logo from "./assets/logo.png";
import bgChar from "./assets/heroImgC.png";
import foreground from "./assets/foreground.png";
import heroImg1 from "./assets/heroImg1.png";
import heroImg2 from "./assets/heroImg2.png";
import heroImg3 from "./assets/heroImg3.png";

const Hero = () => {
  return (
    <div className="relative w-full h-[calc(100vh-72px)] overflow-hidden">
      {/* Bottom Layer */}
      <div className="absolute inset-0 bg-text-muted z-0">
        <img
          src={logo}
          alt="STYRE Logo"
          className="items-center justify-center mx-auto w-100 lg:w-120"
        />
        <img
          src={bgChar}
          alt="Background Character"
          className="absolute bottom-0 left-0 lg:left-90 h-[70%] object-cover "
        />
      </div>

      {/* Middle Layer */}
      <div className="absolute inset-0 z-10 bg-cover bg-center items-center justify-center flex flex-col">
        <p className="text-white text-lg text-center py-4 items-center leading-relaxed flex justify-center">
          Welcome to STYRE
        </p>

        <button className=" rounded-2xl px-6 py-2 text-2xl text-text-primary bg-accent-hover hover:bg-accent font-Montserrat cursor-pointer z-30 transition duration-300">
          Shop Now
        </button>
      </div>

      {/* Top Layer */}
      <div
        className="absolute inset-0 z-20 bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: `url(${foreground})` }}
      >
        <div className="relative z-30 flex gap-10 items-center justify-around bottom-10 h-full px-10 ">
          <div className="absolute bottom-6 lg:left-70  ">
            <p className="bottom-5 text-lg text-text-primary text-left leading-relaxed font-Montserrat pl-2 md:text-xl lg:text-2xl">
              Discover modern streetwear designed for bold, confident style.{" "}
              <br /> Shop curated pieces that elevate every look with fresh
              color and premium quality.
            </p>
          </div>
          <div className="hidden absolute md:bottom-40  lg:bottom-5  lg:right-50 md:right-5 md:flex lg:gap-4 md:gap-2 z-30 mt-8">
            <img
              src={heroImg1}
              alt="Hero Image 1"
              className="lg:w-40 md:w-25 object-cover rounded-xl shadow-lg"
            />
            <img
              src={heroImg2}
              alt="Hero Image 2"
              className="lg:w-40 md:w-25 object-cover rounded-xl shadow-lg"
            />
            <img
              src={heroImg3}
              alt="Hero Image 3"
              className="lg:w-40 md:w-25 object-cover rounded-xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
