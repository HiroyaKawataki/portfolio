const indexJs = () => {
    const worksTrack = document.querySelector(".works_track");
    const worksContainer = document.querySelector(".works_container");
    if (!worksTrack || !worksContainer) return;

    // 横スクロール自体はCSS(sticky + スクロール駆動アニメーション)で実装
    // カード・矢印(.is-reveal)は範囲内にある間だけ表示(見た目と動きはCSS)
    // 横スクロールアニメーション中はトラックが画面に張り付いている間、
    // 普通の横スクロール(未対応ブラウザ・視差効果を減らす設定)では画面中央にかかっている間
    const supportsScrollTimeline = CSS.supports("animation-timeline: view()");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    worksContainer.classList.add("js-reveal-toggle");

    const update = () => {
        const viewportHeight = window.innerHeight;
        const track = worksTrack.getBoundingClientRect();
        const isScrollAnimation = supportsScrollTimeline && !reducedMotionQuery.matches;
        const isRevealed = isScrollAnimation
            ? track.top <= 0 && track.bottom >= viewportHeight
            : track.top <= viewportHeight / 2 && track.bottom >= viewportHeight / 2;
        worksContainer.classList.toggle("is-revealed", isRevealed);
    };

    // スクロール・リサイズ時に1フレーム1回だけ判定
    let ticking = false;
    const requestUpdate = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            update();
        });
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    reducedMotionQuery.addEventListener("change", requestUpdate);
    update();
}

indexJs();
