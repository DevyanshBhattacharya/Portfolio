import React from "react";
import { Link } from "react-router-dom";

const experiences = [
  {
    title: "Audio Forensics & ML Explainability",
    company: "South East Technological University",
    duration: "May 2025 - Jun. 2025",
    description: `<ul className="mt-2 list-disc pl-5">
      <li>Conducted research on audio-based <b>deepfake detection</b> and <b>speaker identification</b>, analyzing the role of <b>voiced vs unvoiced</b> segments with <b>5 diverse ML models</b> across <b>4 audio augmentations</b>.</li>
      <li>Evaluated performance against <b>13 distinct speech-based attacks</b>, achieving up to <b>15-20% improvement in F1-score</b> through robust preprocessing and model diversity.</li>
      <li>Applied <b>XAI techniques</b> like SHAP and LIME to interpret model decisions and identify key <b>acoustic features</b> influencing detection and verification outcomes.</li>
    </ul>`,
    website: "",
  },
  {
    title: "Deep Learning Researcher",
    company: "Alstom",
    duration: "Jun. 2024 - Jul. 2024",
    description: `<ul className="mt-2 list-disc pl-5">
      <li>Designed a solution combining <b>language models</b> and <b>image localization</b> technologies, achieving <b>95% text accuracy</b> and <b>90% formula accuracy</b> on a 10,000+ page dataset.</li>
      <li>Built a robust <b>API pipeline</b> using <b>LangChain</b> for seamless integration with <b>GPT APIs</b>, enabling query processing and model interaction with around <b>1.5s response time</b>.</li>
      <li>Improved extraction accuracy by <b>10%</b> over existing methods, validated on diverse datasets using <b>precision, recall</b>, and <b>F1-score metrics</b>.</li>
    </ul>`,
    website: "",
  },
  {
    title: "Machine Learning Engineer",
    company: "Delhi Police - Constable On Patrol",
    duration: "Mar. 2024 - May 2024",
    description: `<ul className="mt-2 list-disc pl-5">
      <li>Engineered and implemented a <b>crime detection model</b> for the <b>COP (Constable on Patrol)</b> service using advanced computer vision techniques such as <b>LRCN, Conv-LSTM</b>, and <b>Vision Transformer</b>, achieving an accuracy of <b>92%</b>.</li>
      <li>Analyzed <b>more than 10,000 crime records</b> to find patterns that improved how resources were allocated by <b>20%</b>.</li>
    </ul>`,
    website: "",
  }
];

const ExperienceSection = () => {
  return (
    <div className="bg-bgDark text-white mt-4 mx-auto w-full md:w-[60%] max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold mb-8">
        Experience
      </h2>
      <div className="relative">
        {experiences.map((experience, index) => (
          <div
            key={index}
            className="relative pl-6 sm:pl-10 pb-8 flex flex-col sm:flex-row"
          >
            <div className="z-10 absolute top-1 left-0 w-4 h-4 sm:w-5 sm:h-5 bg-white border border-4 border-textSecondary rounded-full"></div> {/* Dot */}
            <div className="flex-grow">
              <div className="flex flex-col sm:flex-row sm:justify-between items-start sm:items-center">
                <div>
                  <h3 className="text-xl sm:text-2xl font-semibold">
                    {experience.title}
                  </h3>
                  {experience.website ? (
                    <Link
                      className="relative group text-lg text-textSecondary hover:text-textPrimary w-inherit"
                      to={experience.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {experience.company}
                      <span className="absolute inline-block h-[2px] left-0 bottom-0 w-0 bg-textPrimary transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  ) : (
                    <span className="text-lg text-textSecondary">{experience.company}</span>
                  )}
                </div>
                <p className="text-sm text-textSecondary italic mt-2 sm:mt-0">
                  {experience.duration}
                </p>
              </div>
              <div
                dangerouslySetInnerHTML={{ __html: experience.description }}
                className="mt-4 text-sm sm:text-base"
              ></div>
            </div>
            {index !== experiences.length - 1 && (
              <div className="absolute left-[5px] sm:left-[7px] top-4 w-[6px] h-full bg-textSecondary/50"></div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceSection;
