import { gsap } from "gsap";

import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const initParticles = await loadSlim(tsParticles);

// タイトルスライドイン
document.addEventListener("astro:after-swap", () => {
    const head = document.querySelector(".work_top_head");

    if (!head) return; 

    gsap.from(head.children, {
        x: -30,
        opacity: 0,
        duration: 0.3,
        delay: 0.2,
        ease: "power2.out",
        stagger: 0.09,
    });
});