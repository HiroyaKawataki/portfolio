import type { Container } from "@tsparticles/engine";
import { tsParticles, particlesReady, prefersReducedMotion, worksTsParticles } from "./particles";

// ファーストビューのパーティクルの数(画面幅で決める。読み込み時に判定)
// 480px以下: 6個 / 960px以下: 10個 / それより大きい: 14個
// (スマホの縦向きは480px以下に収める。Firefoxは端末によって画面幅を430px台と計算することがあるため、428pxより余裕を持たせる)
const firstViewParticleCount =
    window.matchMedia("(max-width: 480px)").matches ? 6
    : window.matchMedia("(max-width: 960px)").matches ? 10
    : 14;

// ファーストビューはsticky(画面上部に張り付き、後のセクションが上に重なる)で常に画面内にあるため、
// tsParticlesのpauseOnOutsideViewportでは止まらない。
// section.aboutが画面最上部に到達したら(ファーストビューが完全に隠れたら)停止し、戻ったら再開する
const pauseWhenAboutReachesTop = (container: Container | undefined) => {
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
                    // タップ・クリックで増やすのはファーストビューの中だけ(既定の"window"だとページのどこを押しても増える)
                    "detectsOn": "parent",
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
                        "value": firstViewParticleCount,
                        // 押して増やせるのは最初の数の2倍まで。超えたら古いものから消す
                        "limit": {
                            "mode": "delete",
                            "value": firstViewParticleCount * 2
                        }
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

    // キーボード(Tab)でカードに移った時、そのカードが画面に出る位置まで縦にスクロールする
    // 横スクロールアニメーション中は、ブラウザが縦にスクロールしてもカードが横に動かず、
    // 画面の外や非表示のカードにフォーカスが残ってしまうため
    // (普通の横スクロールの時は、ブラウザが自動でカードを画面に入れるので何もしない)
    const worksUl = worksContainer.querySelector<HTMLElement>(".works_ul");
    worksUl?.addEventListener("focusin", (event) => {
        const isScrollAnimation = supportsScrollTimeline && !reducedMotionQuery.matches;
        const target = event.target as HTMLElement;
        if (!isScrollAnimation || !target.matches(":focus-visible")) return;

        const card = target.closest<HTMLElement>(".works_li");
        const firstCard = worksUl.querySelector<HTMLElement>(".works_li");
        if (!card || !firstCard) return;

        // 横に動く量(CSSのworks-slide: 一覧の幅 - カード1枚の幅 - 70px)
        const slideDistance = worksUl.offsetWidth - card.offsetWidth - 70;
        // 縦スクロールで横に動く範囲(トラックの高さ - 固定する部分の高さ)と、その始まり
        // (スマホ横向きは見出しの分だけ上で固定するので、その分遅れて動き出す)
        const scrollRange = (worksTrack as HTMLElement).offsetHeight - (worksContainer as HTMLElement).offsetHeight;
        const startOffset = -parseFloat(getComputedStyle(worksContainer).top) || 0;
        if (slideDistance <= 0 || scrollRange <= 0) return;

        // このカードを1枚目のカードの位置まで動かす割合(0〜1)
        const progress = Math.min(1, Math.max(0, (card.offsetLeft - firstCard.offsetLeft) / slideDistance));
        const trackTop = worksTrack.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: trackTop + startOffset + progress * scrollRange });
    });
}
