import React from 'react';

// Array of skills and their proficiency (out of 100)
const skills = [
  { name: "Python", level: 95 },
  { name: "C/C++", level: 85 },
  { name: "SQL", level: 80 },
  { name: "MATLAB", level: 75 },
  { name: "Assembly", level: 70 },
  { name: "PyTorch", level: 90 },
  { name: "TensorFlow", level: 85 },
  { name: "Langchain", level: 85 },
  { name: "Scikit-learn", level: 90 },
  { name: "Flask", level: 80 },
  { name: "Streamlit", level: 85 },
  { name: "Transformers", level: 90 },
  { name: "GenAI", level: 90 },
  { name: "GANs", level: 85 },
  { name: "Git", level: 95 },
  { name: "Github", level: 95 },
  { name: "GCP", level: 75 },
  { name: "VS Code", level: 90 },
  { name: "Jupyter", level: 95 },
  { name: "Anaconda", level: 90 },
  { name: "COMSOL", level: 70 },
];



// const SkillSet = () => {
//   return (
//     <div className="p-6 bg-darkCard/50 text-white rounded-xl">
//       <h2 className="text-3xl font-semibold mb-6">My Skills</h2>
//       <div className="flex flex-col flex-wrap h-[350px] gap-4">
//       {skills.map((skill, index) => (
//         <ProgressBar key={index} skill={skill.name} level={skill.level} />
//       ))}
//       </div>
//     </div>
//   );
// };
const SkillSet = () => {
  return (
    <div className="text-white rounded-xl">
      <h2 className="text-2xl font-semibold mb-6">My Skills</h2>
      <div className="flex flex-wrap gap-4">
      {skills.map((skill, index) => (
        <div className='flex justify-center items-center px-3 py-1 bg-darkCard/50 rounded-lg border border-1 border-textSecondary/20 transition-all duration-300 hover:bg-textSecondary/20 '>
            {skill.name}
        </div>
      ))}
      </div>
    </div>
  );
};

export default SkillSet;
