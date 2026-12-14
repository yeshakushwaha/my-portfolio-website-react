import React from "react";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile2.png";
import { useTypewriter, Cursor } from "react-simple-typewriter";

const About = () => {
  const [text] = useTypewriter({
    words: [
      "Software Developer",
      "React Developer",
      "UI/UX Developer",
      "Coder",
    ],
    loop: 0,
    typeSpeed: 100,
    deleteSpeed: 50,
    delaySpeed: 2000,
  });

  return (
    <section
      id="about"
      className="py-4 px-[7vw] md:px-[7vw] lg:px-[13vw] font-sans mt-16 md:mt-20 lg:mt-26"
    >
      <div className="flex flex-col-reverse md:flex-row justify-between items-center gap-20">
        {/* Left Side */}
        <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">
          {/* Greeting */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Yesha Kushwaha
          </h2>
          {/* Skills heading with typing effect */}
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec] mb-4 leading-tight">
            <span className="text-white">I am a </span>
            <span className="text-[#8245ec]">{text}</span>
            <Cursor cursorColor="#8245ec" />
          </h3>
          {/* About me paragraph */}
          <p className="text-base sm:text-md md:text-md text-gray-400 mb-10 mt-8 leading-relaxed text-justify">
            I am a Software Developer with over 8 years of experience in building
            modern, responsive, and easy-to-use web applications using React. I
            focus on creating clean and fast user interfaces that work well on
            all devices. I have strong knowledge of front-end technologies and
            enjoy turning designs into smooth and interactive websites. I also
            work closely with back-end teams to make sure everything works
            together seamlessly.
          </p>
          {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/1XZUhC9CW6ZCtXs7cIF7W3YDTgRcIbpXn/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: "linear-gradient(90deg, #f6339a, #a855f7)",
              boxShadow: "0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec",
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}

        <div className="md:w-1/2 flex justify-center md:justify-end">
          <Tilt
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img
              src={profileImage}
              alt="Yesha Kushwaha"
              className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
            />
          </Tilt>
        </div>
      </div>
    </section>
  );
};

export default About;
