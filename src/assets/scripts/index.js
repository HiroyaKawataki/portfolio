// ライブラリ（works横スクロールのみGSAPを使用）
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// ページ遷移ごとにスクロールイベントを解除するため
let worksAbortController;

const indexJs = async () => {
    worksAbortController?.abort();

    // works横スクロール
    const works = document.querySelector(".works");
    const worksInner = document.querySelector(".works_inner");
    const worksContainer = document.querySelector(".works_container");
    const worksUl = document.querySelector(".works_ul")
    const firstworkLi = document.querySelector(".work_li");
    if (works && worksInner && worksContainer && worksUl && firstworkLi) {
        const worksUlWidth = worksUl.offsetWidth;
        const workLiLength = -(100 - firstworkLi.offsetWidth / worksUl.offsetWidth * 100 - 70 / worksUl.offsetWidth * 100);

        // ピン留め前に .works_inner の位置・高さを計測（.is-reveal の表示判定用）
        const worksInnerOffset = worksInner.getBoundingClientRect().top - works.getBoundingClientRect().top;
        const worksInnerHeight = worksInner.offsetHeight;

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

        // スクロール位置に応じたクラスの切り替え
        worksInner.classList.add("js-reveal");

        const updateWorksState = () => {
            const viewportHeight = window.innerHeight;
            const worksRect = works.getBoundingClientRect();

            // .is-reveal の表示: .works_inner の中心が画面中央に来てから worksUlWidth 分スクロールする間
            const innerCenter = worksRect.top + worksInnerOffset + worksInnerHeight / 2;
            const progress = viewportHeight / 2 - innerCenter;
            worksInner.classList.toggle("is-revealed", progress >= 0 && progress <= worksUlWidth);

            // works テキストアニメーション: .works の上端が画面上端〜下端が画面下端の間
            worksContainer.classList.toggle("is-active", worksRect.top <= 0 && worksRect.bottom >= viewportHeight);
        };

        worksAbortController = new AbortController();
        const { signal } = worksAbortController;
        window.addEventListener("scroll", updateWorksState, { passive: true, signal });
        window.addEventListener("resize", updateWorksState, { signal });
        updateWorksState();

        // 初期状態を描画してからトランジションを有効化（リロード時は最初から表示）
        requestAnimationFrame(() => requestAnimationFrame(() => {
            worksInner.classList.add("is-reveal-ready");
        }));
    }
}

// view transition対策
document.addEventListener("astro:page-load", () => {
    indexJs();
});
