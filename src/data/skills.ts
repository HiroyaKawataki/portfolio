import { Brush, Code, Film, SixteenthNotes } from "@lucide/astro";

// スキルの一覧。levelはメーターの割合(0〜100)
// idは分野の色(global.cssの --color-○○-from / --color-○○-to)に対応
export const skillCategories = [
    {
        id: "design",
        Icon: Brush,
        title: "Design",
        skills: [
            { name: "figma", level: 80 },
            { name: "Photoshop", level: 50 },
            { name: "illustrator", level: 50 },
            { name: "Affinity", level: 80 },
        ],
    },
    {
        id: "development",
        Icon: Code,
        title: "Development",
        skills: [
            { name: "HTML/CSS", level: 100 },
            { name: "Sass", level: 90 },
            { name: "JavaScript", level: 80 },
            { name: "GSAP", level: 60 },
            { name: "PHP", level: 80 },
            { name: "WordPress", level: 85 },
            { name: "Astro", level: 60 },
        ],
    },
    {
        id: "motion",
        Icon: Film,
        title: "Motion & Video",
        skills: [
            { name: "Premiere pro", level: 65 },
            { name: "After Effects", level: 65 },
            { name: "Davinci Resolve", level: 80 },
            { name: "Cavalry", level: 30 },
        ],
    },
    {
        id: "audio",
        Icon: SixteenthNotes,
        title: "Audio & Music",
        skills: [
            { name: "Fender Studio Pro", level: 100 },
            { name: "Cubase", level: 60 },
            { name: "RX", level: 90 },
        ],
    },
];
