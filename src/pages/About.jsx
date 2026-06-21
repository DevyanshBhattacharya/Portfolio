import React from 'react';
import SkillSet from '../components/SkillProgress';
import { Linkedin, Github, Mail } from "lucide-react";
import { RiTwitterXLine } from "react-icons/ri";
import { AiOutlineDiscord } from "react-icons/ai";
import { FaTelegram } from "react-icons/fa";

const About = () => {
    return (
        <div className="px-4 container mx-auto flex flex-col gap-8 mt-24 w-full md:w-[80%] lg:w-[60%]">
            <h1 className="text-4xl font-semibold">About Me</h1>
            <p className="text-lg sm:text-base md:text-lg">I'm a dedicated Machine Learning Engineer and AI Researcher specializing in Deep Learning, Audio Forensics, and Adversarial ML. I focus on building impactful, robust, and scalable AI solutions. I thrive in dynamic environments where I can apply my skills in coding, data science, and problem-solving to build impactful projects.</p>
            <p className="text-lg sm:text-base md:text-lg">I take a research-oriented approach to development, ensuring that all my models are highly accurate, performant, and scalable. Whether I’m building a deepfake detection system or engineering adversarial image cloaking tools, my goal is always to create solutions that push the boundaries of current technology. In addition to model training and evaluation, I have experience in building end-to-end ML pipelines and APIs, integrating large language models, and developing full-stack interfaces for AI applications.</p>
            <p className="text-2xl font-semibold">My Philosophy</p>
            <p className="text-lg sm:text-base md:text-lg">I believe in the power of continuous learning and am always exploring new AI technologies, architectures, and frameworks to stay ahead of the curve. My problem-solving approach is data-driven, and I focus on using the right models for the job to ensure efficiency, scalability, and security in the solutions I create.</p>
            <p className="text-lg sm:text-base md:text-lg">As I continue to grow professionally, I’m eager to collaborate on projects that challenge me and push the boundaries of what technology can achieve. I’m actively looking for opportunities to expand my knowledge in emerging fields like Explainable AI (XAI) and Computer Vision. When I’m not coding or researching, I enjoy participating in hackathons, sharing my knowledge, and keeping up with the latest advancements in AI.</p>

            <p className="text-lg sm:text-base md:text-lg">Feel free to reach out to me for collaborations, freelance work, or just to chat about tech! I’d love to connect.</p>

            <SkillSet />

            <h1 className="text-2xl font-semibold mt-8">Contact Details</h1>
            <div className="flex gap-4 flex-wrap">
                <div className="group relative overflow-hidden w-12 h-12 md:w-16 md:h-16 rounded-lg hover:opacity-1 mb-4">
                    <Mail
                        className="w-full h-full p-2.5 md:p-4 border border-white/10 rounded-lg cursor-pointer"
                        onClick={() => {
                            window.open("mailto:bhattacharyadevyansh@gmail.com");
                        }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-textSecondary opacity-30 blur-lg group-hover:opacity-100 transition duration-300"></div>
                </div>
                <div className="group relative overflow-hidden w-12 h-12 md:w-16 md:h-16 rounded-lg hover:opacity-1 mb-4">
                    <Linkedin
                        className="w-full h-full p-2.5 md:p-4 border border-white/10 rounded-lg cursor-pointer"
                        onClick={() => {
                            window.open("https://www.linkedin.com/in/bhattacharyadevyansh/");
                        }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-textSecondary opacity-30 blur-lg group-hover:opacity-100 transition duration-300"></div>
                </div>
                <div className="group relative overflow-hidden w-12 h-12 md:w-16 md:h-16 rounded-lg hover:opacity-1 mb-4">
                    <Github
                        className="w-full h-full p-2.5 md:p-4 border border-white/10 rounded-lg cursor-pointer"
                        onClick={() => {
                            window.open("https://www.github.com/DevyanshBhattacharya");
                        }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-2 bg-textSecondary opacity-30 blur-lg group-hover:opacity-100 transition duration-300"></div>
                </div>
            </div>
        </div>
    );
}

export default About;
