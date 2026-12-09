import { tsParticles } from "@tsparticles/engine";
// 使う機能だけを読み込む
import { loadBasic } from "@tsparticles/basic";
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity";
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links";
import { loadExternalPushInteraction } from "@tsparticles/interaction-external-push";

const particlesReady = (async () => {
    await loadBasic(tsParticles);
    await loadInteractivityPlugin(tsParticles);
    await Promise.all([
        loadParticlesLinksInteraction(tsParticles),
        loadExternalPushInteraction(tsParticles),
    ]);
})();

// スクロールアニメーション
// start: 要素の上端が画面上端から何%の位置に来たら再生するか
// skipInViewport: 読み込み時にすでに画面内にある要素はアニメーションしない
const scrollAnimations = [
    { selector: ".fade-up", start: 90, skipInViewport: true },
    { selector: ".section_title", start: 90, skipInViewport: true },
    { selector: ".blur-reveal", start: 87, skipInViewport: false },
    { selector: ".skills_meter", start: 88, skipInViewport: true },
];

// ページ遷移ごとにスクロールイベントを解除するため
let scrollAbortController;

const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom > 0;
};

const initScrollAnimations = () => {
    scrollAbortController?.abort();

    // 再生待ちの要素
    let pending = [];

    scrollAnimations.forEach(({ selector, start, skipInViewport }) => {
        document.querySelectorAll(selector).forEach((element) => {
            if (skipInViewport && isInViewport(element)) return;

            element.classList.add("js-anim");
            pending.push({ element, start });
        });
    });

    if (pending.length === 0) return;

    // 要素の上端が開始位置を通過したら再生（一気にスクロールして通り過ぎた場合も含む）
    const check = () => {
        const viewportHeight = window.innerHeight;

        pending = pending.filter(({ element, start }) => {
            if (element.getBoundingClientRect().top > viewportHeight * start / 100) return true;

            element.classList.add("is-inview");
            return false;
        });

        if (pending.length === 0) scrollAbortController.abort();
    };

    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            check();
        });
    };

    scrollAbortController = new AbortController();
    const { signal } = scrollAbortController;
    window.addEventListener("scroll", onScroll, { passive: true, signal });
    window.addEventListener("resize", onScroll, { signal });

    // 初期状態（非表示）を描画してから判定し、トランジションを確実に再生させる
    requestAnimationFrame(() => requestAnimationFrame(check));
};

const commonJs = async () => {
    const firstViewBg = document.querySelector(".first-view_bg");
    const worksBg = document.querySelector(".works_bg");
    const workBg = document.querySelector(".work_bg");

    if (firstViewBg || worksBg || workBg) {
        // tsParticles読み込み待ち
        await particlesReady

        if (firstViewBg) {
            // ファーストビュー背景
            await tsParticles.load({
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
                            "value": 10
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
                            "enable": true,
                            "speed": 1,
                        }
                    },
                    fullScreen: {
                        enable: false,
                    },
                    pauseOnOutsideViewport: true,
                    pauseOnBlur: true
                },
            });
        }

        const worksParticlesColor = "#f0f0f0";
        const worksTsParticles = {
            "particles": {
                "number": {
                    "value": 80,
                    "density": {
                        "enable": true
                    }
                },
                "paint": {
                    "fill": {
                        "color": {
                            "value": worksParticlesColor,
                        },
                        "enable": true
                    }
                },
                "shape": {
                    "type": "circle"
                },
                "opacity": {
                    "value": 0.5
                },
                "size": {
                    "value": {
                        "min": 1,
                        "max": 3
                    }
                },
                "links": {
                    "enable": true,
                    "distance": 200,
                    "color": worksParticlesColor,
                    "opacity": 0.4,
                    "width": 2
                },
                "move": {
                    "enable": true,
                    "speed": 1
                }
            },
            "background": {
                "color": "#424242"
            },
            fullScreen: {
                enable: false,
            },
            pauseOnOutsideViewport: true,
            pauseOnBlur: true
        }

        if (worksBg) {
            // works背景
            await tsParticles.load({
                id: "works",
                options: worksTsParticles,
            });
        }

        if (workBg) {
            // work背景
            await tsParticles.load({
                id: "work-top",
                options: worksTsParticles,
            });
        }
    }

    // ハンバーガーメニュー
    const headerMenu = document.getElementById('main-menu');
    const headerMenuOpBtn = document.getElementById('main-menu_open');

    headerMenuOpBtn?.addEventListener("click", () => {
        // テキストアニメーションはCSS(@starting-style)で実行
        headerMenu?.showModal();
    });

    // メインメニュー
    const headerMenuCloBtn = document.getElementById("main-menu_close");

    headerMenuCloBtn?.addEventListener("click", () => {
        headerMenu?.close();
    })

    const headerMenuList = document.querySelectorAll(".main-menu_child");

    headerMenuList.forEach((el) => {
        el.addEventListener("click", () => {
            if (!headerMenu) return;

            headerMenu.classList.remove("is-animation")
            headerMenu.close();
            headerMenu.classList.add("is-animation")
        });
    });

    // スクロールアニメーション（フェードアップ・スライドイン・テキストフェードイン・横グラフ）
    initScrollAnimations();
}

document.addEventListener("astro:page-load", () => {
    commonJs();
});