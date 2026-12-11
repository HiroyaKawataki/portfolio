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

// 視差効果を減らす設定(背景パーティクルの移動を止める)
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    const workBg = document.querySelector(".work_bg");

    if (firstViewBg || worksBg || workBg) {
        // tsParticles読み込み待ち
        await particlesReady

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

        const worksParticlesColor = "#f0f0f0";
        const worksTsParticles = {
            // 親要素(セクション)を監視対象にして、pauseOnOutsideViewportで画面外の時に停止させる
            // (既定の"window"だと監視対象がdocumentになり、画面外でも停止しない)
            "interactivity": {
                "detectsOn": "parent"
            },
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
                    "enable": !prefersReducedMotion,
                    "speed": 1
                }
            },
            "background": {
                "color": "#424242"
            },
            fullScreen: {
                enable: false,
            },
            // 画面の解像度に合わせず等倍で描く(描き直すピクセル数を減らして軽くする。見た目の大きさは同じ)
            detectRetina: false,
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
};

initParticles();

// ハンバーガーメニュー
// メニュー内リンクの表示アニメーションはCSS(@starting-style)で実装
const headerMenu = document.getElementById('main-menu');
const headerMenuOpBtn = document.getElementById('main-menu_open');

headerMenuOpBtn?.addEventListener("click", () => {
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

// 要素の一部でも画面内にあるか
const isInViewport = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
};

// スクロールで表示されるアニメーション(1回だけ再生)
// 見た目と動きはCSS(.js-reveal / .is-inview)で定義
const revealTargets = [
    // [セレクタ, 発火位置(画面上端から%), 読み込み時に画面内なら再生しない]
    [".fade-up", 90, true], // フェードアップ
    [".section_title", 90, true], // スライドイン
    [".blur-reveal", 87, false], // テキストフェードイン
    [".skills_meter", 88, true], // 横グラフアニメーション
];

revealTargets.forEach(([selector, startPercent, skipIfInViewport]) => {
    // 監視範囲を「画面上方向へ十分広く ～ 発火位置」にして、
    // 一気にスクロールして通り過ぎた要素も表示されるようにする
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-inview");
            observer.unobserve(entry.target);
        });
    }, { rootMargin: `100000px 0px -${100 - startPercent}% 0px` });

    document.querySelectorAll(selector).forEach((element) => {
        if (skipIfInViewport && isInViewport(element)) return;

        element.classList.add("js-reveal");
        observer.observe(element);
    });
});
