import { tsParticles, particlesReady, prefersReducedMotion, worksTsParticles } from "./particles.js";

// ファーストビューのパーティクルの数(画面幅で決める。読み込み時に判定)
// 428px以下: 6個 / 960px以下: 10個 / それより大きい: 14個
const firstViewParticleCount =
    window.matchMedia("(max-width: 428px)").matches ? 6
    : window.matchMedia("(max-width: 960px)").matches ? 10
    : 14;

// ファーストビューはsticky(画面上部に張り付き、後のセクションが上に重なる)で常に画面内にあるため、
// tsParticlesのpauseOnOutsideViewportでは止まらない。
// section.aboutが画面最上部に到達したら(ファーストビューが完全に隠れたら)停止し、戻ったら再開する
const pauseWhenAboutReachesTop = (container) => {
    const about = document.querySelector("section.about");
    if (!container || !about) return;

    // 監視範囲を「画面上方向へ十分広く ～ 画面の最上部」にして、
    // aboutの上端が画面最上部より上にある間(一気にスクロールして通り過ぎた後も)を判定する
    const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
            container.pause();
        } else {
            container.play();
        }
    }, { rootMargin: "100000px 0px -100% 0px" });

    observer.observe(about);
};

// 背景パーティクル(読み込みを待つ処理はこの関数内だけにして、他の処理を待たせない)
const initParticles = async () => {
    const firstViewBg = document.querySelector(".first-view_bg");
    const worksBg = document.querySelector(".works_bg");
    if (!firstViewBg && !worksBg) return;

    // tsParticles読み込み待ち
    await particlesReady;

    if (firstViewBg) {
        // ファーストビュー背景
        const firstViewParticles = await tsParticles.load({
            id: "first-view",
            options: {
                "interactivity": {
                    "events": {
                        "onClick": {
                            "enable": true,
                            "mode": "push"
                        }
                    },
                    "modes": {
                        "push": {
                            "quantity": 1
                        }
                    }
                },
                "particles": {
                    "number": {
                        "value": firstViewParticleCount
                    },
                    "paint": {
                        "fill": {
                            "color": {
                                "value": [
                                    "#FF0000",
                                    "#00FF00",
                                    "#0000FF",
                                ]
                            },
                            "enable": true
                        }
                    },
                    "shape": {
                        "type": "circle"
                    },
                    "opacity": {
                        "value": {
                            "min": 0.7,
                            "max": 0.9
                        }
                    },
                    "size": {
                        "value": {
                            "min": 30,
                            "max": 100
                        },
                    },
                    "move": {
                        "enable": !prefersReducedMotion,
                        "speed": 1,
                    }
                },
                fullScreen: {
                    enable: false,
                },
                // 画面の解像度に合わせず等倍で描く(描き直すピクセル数を減らして軽くする。見た目の大きさは同じ)
                detectRetina: false,
                pauseOnOutsideViewport: true,
                pauseOnBlur: true
            },
        });

        pauseWhenAboutReachesTop(firstViewParticles);
    }

    if (worksBg) {
        // works背景
        await tsParticles.load({
            id: "works",
            options: worksTsParticles,
        });
    }
};

initParticles();

const worksTrack = document.querySelector(".works_track");
const worksContainer = document.querySelector(".works_container");

if (worksTrack && worksContainer) {
    // 横スクロール自体はCSS(sticky + スクロール駆動アニメーション)で実装
    // カード(.is-reveal)は範囲内にある間だけ表示(見た目と動きはCSS)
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

    // 横スクロールアニメーション中(トラックが画面に張り付いている間)は、
    // 横方向のホイール操作(トラックパッドの左右スワイプ・Shift+ホイール)も縦スクロールに変換して受け付ける
    // (横の動きは縦スクロール量で進むため、横の移動量をそのまま縦に足せば同じ向きに進む)
    const LINE_HEIGHT = 16;
    const onWheel = (event) => {
        if (!supportsScrollTimeline || reducedMotionQuery.matches) return;
        // 縦の動きの方が大きい時は普通の縦スクロールに任せる
        if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;

        const viewportHeight = window.innerHeight;
        const track = worksTrack.getBoundingClientRect();
        // 張り付いている間だけ(張り付く前・後は何もしない)
        if (track.top > 0 || track.bottom < viewportHeight) return;

        // deltaModeが行単位・ページ単位の時はpxに直す
        const unit = event.deltaMode === 1 ? LINE_HEIGHT : event.deltaMode === 2 ? viewportHeight : 1;
        const delta = event.deltaX * unit;

        // 張り付いている範囲内に収める(横スクロールで張り付きの外まで縦に動かさない)
        const remainingForward = track.bottom - viewportHeight; // 右(先)へ進める残り
        const remainingBackward = -track.top; // 左(前)へ戻れる残り
        const amount = Math.max(-remainingBackward, Math.min(remainingForward, delta));
        // 端まで来ていたらブラウザの標準動作に任せる
        if (amount === 0) return;

        event.preventDefault();
        // html の scroll-behavior: smooth を効かせると操作に遅れるので即時に動かす
        window.scrollBy({ top: amount, behavior: "instant" });
    };

    // preventDefaultするのでpassive: false
    window.addEventListener("wheel", onWheel, { passive: false });
}
