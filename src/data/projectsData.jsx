import deeptrace_logo_transaprent from "../assets/deeptrace_logo_transparent.png";
import deeptrace from "../assets/deeptrace-dashboard.png";
import deeptraceLanding from "../assets/deeptrace-landing.png";
import deeptracesignup from "../assets/deeptrace-signup.png";
import deeptraceUpload from "../assets/deeptrace-upload.png";
import deeptraceWorkflow from "../assets/workflow_diagram_New.png";
import fallbackIcon from "../assets/fallbackIcon.png";

const projectsData = [
    {
        ProjectId: 0,
        ProjectName: "DeepTrace",
        ProjectTagline: "Blockchain and Machine Learning based Deepfake Detection platform. ",
        ProjectDescription: "<p><b>DeepTrace</b> is an innovative blockchain and machine learning-based platform designed to combat the <b>growing issue of deepfake videos</b> by leveraging advanced technology and <b>ensuring user privacy</b>. By utilizing the immutable and decentralized nature of blockchain, DeepTrace delivers a highly accurate and trustworthy solution for detecting and mitigating deepfake content worldwide.<br/><br/>Implemented a <b>novel Ensemble Learning architecture</b> using <b>Swin Transformer & EfficientNet</b>, achieving <b>98.32% accuracy</b>, and leveraging <b>Private Blockchain</b> to ensure tamper-proof auditability.</p>",
        ProjectTechUsed: ["Python", "Flask", "PyTorch", "TensorFlow", "React", "Node.js", "MongoDB", "Solidity"],
        ProjectLinks: ["https://www.github.com/DevyanshBhattacharya/DeepTrace"],
        ProjectLogo: deeptrace_logo_transaprent,
        ProjectImages: [deeptrace, deeptraceLanding, deeptracesignup, deeptraceUpload, deeptraceWorkflow],
        ProjectVideo: ["https://www.youtube.com/embed/k2KG_4mlOEo"],
        thumbnailImg: deeptrace,
    },
    {
        ProjectId: 1,
        ProjectName: "Mirage AI",
        ProjectTagline: "Adversarial image cloaking tool to protect faces and artworks from unauthorized AI model training.",
        ProjectDescription: "<p>Engineered an <b>adversarial perturbation-based image cloaking tool</b> to protect faces and artworks from unauthorized AI model training, using <b>FGSM/PGD and One-pixel attack</b>.<br/><br/>Devised two core modules <b>Face Protection</b> and <b>Art Protection</b> achieving a <b>94.6% fooling rate</b> against mainstream vision models and diffusion backbones such as <b>CLIP, FaceNet, and ResNet</b>.</p>",
        ProjectTechUsed: ["Python", "PyTorch", "GANs", "Flask", "React", "Adversarial ML"],
        ProjectLinks: ["https://github.com/DevyanshBhattacharya/Mirage-AI"],
        ProjectLogo: fallbackIcon,
        ProjectImages: [fallbackIcon],
        ProjectVideo: [],
        thumbnailImg: fallbackIcon,
    }
];

export { projectsData };
