
import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[5vw] md:px-[7vw] lg:px-[10vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Section Title */}
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold text-white">
          SKILLS
        </h2>

        <div className="w-24 h-1 bg-[#f6339a] mx-auto mt-2"></div>

        <p className="text-gray-400 mt-4 text-base sm:text-lg font-semibold">
          An overview of my technical skills developed through hands-on
          project experience.
        </p>
      </div>

      {/* Skill Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 py-8 w-full">

        {SkillsInfo.map((category) => (
          <div
            key={category.title}
            className="w-full min-w-0 bg-gray-900/90 backdrop-blur-md
            px-6 sm:px-6 py-8 rounded-4xl border border-white
            shadow-[0_0_20px_1px_rgba(130,69,236,0.3)]"
          >
            {/* Category Title */}
            <h3 className="text-2xl sm:text-3xl font-semibold
            text-gray-300 mb-6 text-center">
              {category.title}
            </h3>

            {/* Skill Items */}
            <Tilt
              tiltMaxAngleX={10}
              tiltMaxAngleY={10}
              perspective={1000}
              scale={1.02}
              transitionSpeed={1000}
              gyroscope={true}
              className="w-full"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">

                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center justify-center gap-2
                    min-w-0 w-full min-h-[53px]
                    bg-transparent border-2 border-gray-700
                    rounded-4xl px-2 py-2
                    hover:border-[#f6339a]
                    transition-all duration-300"
                  >
                    {/* Skill Logo */}
                    <img
                      src={skill.logo}
                      alt={`${skill.name} logo`}
                      className="w-6 h-6 sm:w-7 sm:h-7
                      object-contain flex-shrink-0"
                    />

                    {/* Skill Name */}
                    <span
                      className="text-xs sm:text-sm text-gray-300
                      leading-tight text-center min-w-0
                      break-words"
                    >
                      {skill.name}
                    </span>
                  </div>
                ))}

              </div>
            </Tilt>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Skills;
