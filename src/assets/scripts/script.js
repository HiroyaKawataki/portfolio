import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

import { tsParticles } from "@tsparticles/engine";
// 使う機能だけを読み込む
import { loadBasic } from "@tsparticles/basic"; // 円・移動・色・大きさ・透明度など基本機能
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity"; // 操作・つながり系の土台
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links"; // works背景の線（links）
import { loadExternalPushInteraction } from "@tsparticles/interaction-external-push"; // ファーストビューのクリックで追加（push）

// プラグインの読み込み（最初の1回だけ）
const particlesReady = (async () => {
    await loadBasic(tsParticles);
    await loadInteractivityPlugin(tsParticles); // links・pushより先に読み込む必要がある
    await Promise.all([
        loadParticlesLinksInteraction(tsParticles),
        loadExternalPushInteraction(tsParticles),
    ]);
})();

// ページ遷移のたびに増える番号。読み込み中にページが切り替わったかの判定に使う
let particlesLoadId = 0;

const loadParticles = async (loadId, params) => {
    if (loadId !== particlesLoadId) return;
    const container = await tsParticles.load(params);
    // 読み込み中にページが切り替わっていたら、古いページのものなので破棄
    if (loadId !== particlesLoadId) container?.destroy();
};

const destroyParticles = () => {
    particlesLoadId++;
    // destroy() で items から取り除かれるため、コピーしてから回す
    [...tsParticles.items].forEach((container) => container.destroy());
};

// ===== tsParticles =====
const initParticles = async () => {
    const loadId = particlesLoadId;
    const firstViewBg = document.querySelector(".first-view_bg");
    const worksBg = document.querySelector(".works_bg");
    const workBg = document.querySelector(".work_bg");

    if (firstViewBg || worksBg || workBg) {
        // tsParticles読み込み待ち
        await particlesReady;

        if (firstViewBg) {
            // ファーストビュー背景
            await loadParticles(loadId, {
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
                "color": "#3a3a3a"
            },
            fullScreen: {
                enable: false,
            },
            pauseOnOutsideViewport: true,
            pauseOnBlur: true
        }

        if (worksBg) {
            // works背景
            await loadParticles(loadId, {
                id: "works",
                options: worksTsParticles,
            });
        }

        if (workBg) {
            // work背景
            await loadParticles(loadId, {
                id: "work-top",
                options: worksTsParticles,
            });
        }
    }
};

// ===== GSAP =====
let gsapCtx;

const initAnimations = () => {
    // この中で作ったアニメーションとScrollTriggerは gsapCtx に記録され、revert() でまとめて片付く
    // （awaitを書くと、それ以降は記録されないので注意）
    gsapCtx = gsap.context((self) => {
        // ハンバーガーメニュー
        const headerMenu = document.getElementById('main-menu');
        const headerMenuOpBtn = document.getElementById('main-menu_open');

        headerMenuOpBtn?.addEventListener("click", () => {
            headerMenu?.showModal();

            // メインメニューテキストアニメーション
            const el = document.querySelectorAll(".main-menu_child_link");

            // クリック時（あと）に作るアニメーションは自動で記録されないため add() で追加
            self.add(() => {
                gsap.from(el, {
                    filter: "blur(10px)",
                    opacity: 0,
                    clipPath: "inset(0 100% 0 0)",
                    duration: 0.3,
                    delay: 0.1
                });
            });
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

        // フェードアップ
        const fadeUp = ".fade-up";

        gsap.utils.toArray(fadeUp).forEach((element) => {
            if (ScrollTrigger.isInViewport(element)) return;

            gsap.from(
                element,
                {
                    y: 30,
                    opacity: 0,
                    duration: 0.5,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        toggleActions: "play none none none",
                    },
                }
            );
        });

        // スライドイン
        const slideIn = ".section_title";

        gsap.utils.toArray(slideIn).forEach((element) => {
            if (ScrollTrigger.isInViewport(element)) return;

            gsap.from(
                element,
                {
                    x: -30,
                    opacity: 0,
                    duration: 0.3,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 90%",
                        toggleActions: "play none none none",
                    },
                }
            );
        });

        // テキストフェードイン
        gsap.utils.toArray(".blur-reveal").forEach((element) => {
            gsap.from(element,
                {
                    opacity: 0,
                    filter: "blur(10px)",
                    y: 0,
                    duration: 0.4,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 87%",
                        toggleActions: "play none none none",
                    },
                });
        });

        // 横グラフアニメーション
        const meterBar = ".skills_meter";

        gsap.utils.toArray(meterBar).forEach((element) => {
            if (ScrollTrigger.isInViewport(element)) return;

            gsap.from(element, {
                clipPath: "inset(0 100% 0 0)",
                duration: 0.5,
                ease: "power2",
                scrollTrigger: {
                    trigger: element,
                    start: "top 88%",
                    toggleActions: "play none none none",
                },
            });
        });
    });
};

// ページ表示時（初回・ページ遷移後）：初期化
document.addEventListener("astro:page-load", () => {
    initAnimations();
    initParticles();
});

// ページ入れ替え直前：古いページの後片付け
document.addEventListener("astro:before-swap", () => {
    gsapCtx?.revert();
    gsapCtx = undefined;
    destroyParticles();
});