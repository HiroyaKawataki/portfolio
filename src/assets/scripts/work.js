import { tsParticles, particlesReady, worksTsParticles } from "./particles.js";

// 作品ページ上部の背景パーティクル
const initParticles = async () => {
    const workBg = document.querySelector(".work_bg");
    if (!workBg) return;

    // tsParticles読み込み待ち
    await particlesReady;

    await tsParticles.load({
        id: "work-top",
        options: worksTsParticles,
    });
};

initParticles();
