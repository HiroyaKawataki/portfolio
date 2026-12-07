import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import { tsParticles } from "@tsparticles/engine";
import { loadBasic } from "@tsparticles/basic";
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity";
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links";
import { loadExternalPushInteraction } from "@tsparticles/interaction-external-push";

// tsParticles 使用するプラグインだけを登録
// (loadSlim は約30個のプラグインを登録し、読み込みが遅くなるため使わない)
// top-level await にすると、このモジュールの評価とイベント登録が遅れるため Promise のまま保持する
// 【一時的なデバッグ用】?debug 付きで開いたときだけ状態を画面に表示する(BaseLayout.astro 参照)
const dbg = (msg) => window.__dbg?.(msg);
if (window.__dbg) window.__tsp = tsParticles;

const initParticles = (async () => {
    await Promise.all([
        loadBasic(tsParticles).then(() => dbg("loadBasic 完了")), // 円・移動・色・サイズ・透明度など
        (async () => {
            await loadInteractivityPlugin(tsParticles);
            dbg("loadInteractivityPlugin 完了");
            await Promise.all([
                loadParticlesLinksInteraction(tsParticles), // works / work の線
                loadExternalPushInteraction(tsParticles), // ファーストビューのクリックで追加
            ]);
        })(),
    ]);
})();

// ==========================================
// tsParticles 背景
// ==========================================
const initParticlesBg = async () => {
    const firstViewBg = document.querySelector(".first-view_bg");
    const worksBg = document.querySelector(".works_bg");
    const workBg = document.querySelector(".work_bg");

    if (firstViewBg || worksBg || workBg) {
        // tsParticles読み込み待ち
        dbg("プラグイン登録待ち");
        await initParticles
        dbg("プラグイン登録完了");

        if (firstViewBg) {
            // ファーストビュー背景
            dbg("first-view: load 開始");
            await tsParticles.load({
                id: "first-view",
                options: {
                    "key": "big",
                    "name": "Big Particles",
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
                    "poisson": {
                        "enable": true
                    },
                    fullScreen: {
                        enable: false,
                    },
                    pauseOnOutsideViewport: true,
                    pauseOnBlur: true
                },
            });
            dbg("first-view: load 完了");
        }

        if (worksBg) {
            const itemColor = "#f0f0f0";

            // works背景
            dbg("works: load 開始");
            await tsParticles.load({
                id: "works",
                options: {
                    "key": "basic",
                    "name": "Basic",
                    "particles": {
                        "number": {
                            "value": 200,
                            "density": {
                                "enable": true
                            }
                        },
                        "paint": {
                            "fill": {
                                "color": {
                                    "value": itemColor,
                                    "animation": {
                                        "enable": true,
                                        "speed": 20,
                                        "sync": true
                                    }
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
                            "distance": 150,
                            "color": itemColor,
                            "opacity": 0.4,
                            "width": 1
                        },
                        "move": {
                            "enable": true,
                            "speed": 2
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
                },
            });
            dbg("works: load 完了");
        }

        if (workBg) {
            const itemColor = "#f0f0f0";

            // works背景
            dbg("work-top: load 開始");
            await tsParticles.load({
                id: "work-top",
                options: {
                    "key": "basic",
                    "name": "Basic",
                    "particles": {
                        "number": {
                            "value": 200,
                            "density": {
                                "enable": true
                            }
                        },
                        "paint": {
                            "fill": {
                                "color": {
                                    "value": itemColor,
                                    "animation": {
                                        "enable": true,
                                        "speed": 20,
                                        "sync": true
                                    }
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
                            "distance": 150,
                            "color": itemColor,
                            "opacity": 0.4,
                            "width": 1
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
                },
            });
            dbg("work-top: load 完了");
        }
    }
}

const commonJs = () => {
    // tsParticles背景
    // 読み込みを待たずに先へ進む(待つと、後続の処理や index.js の ScrollTrigger と順番が入れ替わるため)
    initParticlesBg().catch((error) => console.error(error));

    // View Transitiond時のScrollTriggerインスタンス蓄積対策
    ScrollTrigger.getAll().forEach(el => {
        el.kill();
    });

    // ハンバーガーメニュー
    const headerMenu = document.getElementById('main-menu');
    const headerMenuOpBtn = document.getElementById('main-menu_open');

    headerMenuOpBtn?.addEventListener("click", () => {
        headerMenu?.showModal();

        // メインメニューテキストアニメーション
        const el = document.querySelectorAll(".main-menu_child_link");

        gsap.from(el, {
            filter: "blur(10px)",
            opacity: 0,
            clipPath: "inset(0 100% 0 0)",
            duration: 0.3,
            delay: 0.1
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
}

document.addEventListener("astro:page-load", () => {
    commonJs();
});

document.addEventListener("astro:after-swap", () => {
    const head = document.querySelector(".work_top_head");

    if (!head) return;

    gsap.from(head.children, {
        x: -30,
        opacity: 0,
        duration: 0.3,
        delay: 0.2,
        ease: "power2.out",
        stagger: 0.09,
    });
});