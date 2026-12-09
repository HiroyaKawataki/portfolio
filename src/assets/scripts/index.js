// ライブラリ
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const indexJs = async () => {

    // works横スクロール
    const worksUl = document.querySelector(".works_ul")
    const firstworkLi = document.querySelector(".work_li");
    if (worksUl && firstworkLi) {
        const worksUlWidth = worksUl.offsetWidth;
        const workLiLength = -(100 - firstworkLi.offsetWidth / worksUl.offsetWidth * 100 - 70 / worksUl.offsetWidth * 100);

        gsap.from(".is-reveal", {
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".works_inner",
                start: "center center",
                end: `+=${worksUlWidth}`,
                toggleActions: "play reverse play reverse",
            },
        });

        gsap.to(worksUl, {
            xPercent: workLiLength,
            ease: "none",
            duration: 1,
            scrollTrigger: {
                trigger: worksUl,
                pin: ".works_inner",
                start: "center center",
                end: `+=${worksUlWidth}`,
                scrub: true,
            },
        });

        // works テキストアニメーション
        ScrollTrigger.create({
            trigger: ".works",
            start: "top top",
            end: "bottom bottom",
            toggleClass: {
                targets: ".works_container",
                className: "is-active"
            }
        });
    }
}

// view transition対策
document.addEventListener("astro:page-load", () => {
    indexJs();
});