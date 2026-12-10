// ライブラリ
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const indexJs = () => {
    const worksTrack = document.querySelector(".works_track");
    if (!worksTrack) return;

    // 横スクロール自体はCSS(sticky + スクロール駆動アニメーション)で実装
    // 対応ブラウザではトラックに張り付いている間、未対応ブラウザでは画面中央付近にある間だけ表示
    const supportsScrollTimeline = CSS.supports("animation-timeline: view()");

    gsap.from(".is-reveal", {
        opacity: 0,
        filter: "blur(10px)",
        duration: 0.2,
        ease: "power2.out",
        scrollTrigger: {
            trigger: worksTrack,
            start: supportsScrollTimeline ? "top top" : "top center",
            end: supportsScrollTimeline ? "bottom bottom" : "bottom center",
            toggleActions: "play reverse play reverse",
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

indexJs();
