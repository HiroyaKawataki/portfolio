// ライブラリ
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const indexJs = async () => {

    // works横スクロール（CSSで処理。未対応ブラウザのみGSAPで代替）
    const worksTrack = document.querySelector(".works_track");
    const worksUl = document.querySelector(".works_ul");
    const firstworkLi = document.querySelector(".work_li");
    if (worksTrack && worksUl && firstworkLi) {
        gsap.from(".is-reveal", {
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: worksTrack,
                start: "top top",
                end: "bottom bottom",
                toggleActions: "play reverse play reverse",
            },
        });

        if (!CSS.supports("animation-timeline: view()")) {
            gsap.to(worksUl, {
                x: () => -(worksUl.offsetWidth - firstworkLi.offsetWidth - 70),
                ease: "none",
                scrollTrigger: {
                    trigger: worksTrack,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            });
        }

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