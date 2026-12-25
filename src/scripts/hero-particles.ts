import type { Container } from "@tsparticles/engine";
import { tsParticles, particlesReady, prefersReducedMotion } from "./particles";

// ファーストビューのパーティクルの数(画面幅で決める。読み込み時に判定)
// 480px以下: 6個 / 960px以下: 10個 / それより大きい: 14個
// (スマホの縦向きは480px以下に収める。Firefoxは端末によって画面幅を430px台と計算することがあるため、428pxより余裕を持たせる)
const firstViewParticleCount =
    window.matchMedia("(max-width: 480px)").matches ? 6
    : window.matchMedia("(max-width: 960px)").matches ? 10
    : 14;

// ファーストビューはsticky(画面上部に張り付き、後のセクションが上に重なる)で常に画面内にあるため、
// tsParticlesのpauseOnOutsideViewportでは止まらない。
// Aboutの見出しが画面最上部に到達したら(ファーストビューが完全に隠れたら)停止し、戻ったら再開する
const pauseWhenAboutReachesTop = (container: Container | undefined) => {
    // Aboutの上端は円弧で、角からファーストビューが見えるため、sectionではなく見出しで判定する
    const about = document.querySelector("#about .split-title");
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
    const firstViewBg = document.querySelector("#first-view canvas");
    if (!firstViewBg) return;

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
};

initParticles();
