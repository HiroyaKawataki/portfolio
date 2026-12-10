const indexJs = () => {
    const works = document.querySelector(".works");
    const worksTrack = document.querySelector(".works_track");
    const worksContainer = document.querySelector(".works_container");
    if (!works || !worksTrack || !worksContainer) return;

    // 横スクロール自体はCSS(sticky + スクロール駆動アニメーション)で実装
    // カード・矢印(.is-reveal)は範囲内にある間だけ表示(見た目と動きはCSS)
    // 対応ブラウザではトラックが画面に張り付いている間、未対応ブラウザでは画面中央にかかっている間
    const supportsScrollTimeline = CSS.supports("animation-timeline: view()");
    worksContainer.classList.add("js-reveal-toggle");

    const update = () => {
        const viewportHeight = window.innerHeight;
        const track = worksTrack.getBoundingClientRect();
        const isRevealed = supportsScrollTimeline
            ? track.top <= 0 && track.bottom >= viewportHeight
            : track.top <= viewportHeight / 2 && track.bottom >= viewportHeight / 2;
        worksContainer.classList.toggle("is-revealed", isRevealed);

        // works テキストアニメーション(セクションが画面を覆っている間)
        const section = works.getBoundingClientRect();
        worksContainer.classList.toggle("is-active", section.top <= 0 && section.bottom >= viewportHeight);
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
    update();
}

indexJs();
