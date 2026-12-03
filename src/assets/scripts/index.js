// ライブラリ
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const initParticles = await loadSlim(tsParticles);

const indexJs = async () => {

    const firstViewBg = document.querySelector(".first-view_bg");

    if (firstViewBg) {
        // tsParticles読み込み待ち
        await initParticles

        // ファーストビュー背景
        await tsParticles.load({
            id: "first-view",
            options: {
                "key": "big",
                "name": "Big Particles",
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
                pauseOnOutsideViewport: true,
                pauseOnBlur: true
            },
        });
    }

    // works背景
    const worksBg = document.querySelector(".works_bg");

    if (worksBg) {
        const worksSection = document.getElementById("works");
        const worksBgColor = getComputedStyle(worksSection).backgroundColor;
        worksSection.style.setProperty("background-color", "initial");
        const itemColor = "#f0f0f0";

        // tsParticles読み込み待ち
        await initParticles

        // works背景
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
                    "color": worksBgColor
                },
                fullScreen: {
                    enable: false,
                },
                pauseOnOutsideViewport: true,
                pauseOnBlur: true
            },
        });
    }

    // works横スクロール
    const worksUl = document.querySelector(".works_ul")
    const firstworkLi = document.querySelector(".work_li");
    if (worksUl && firstworkLi) {
        const worksUlWidth = worksUl.offsetWidth;
        const workLiLength = -(100 - firstworkLi.offsetWidth / worksUl.offsetWidth * 100 - 70 / worksUl.offsetWidth * 100);

        gsap.from(".is-reveal", {
            opacity: 0,
            filter: "blur(10px)",
            duration: 0.2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: ".works_inner",
                start: "center center",
                end: `+=${worksUlWidth}`,
                toggleActions: "play reverse play reverse",
            },
        });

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

        // works テキストアニメーション
        ScrollTrigger.create({
            trigger: ".works",
            start: "top top",
            end: "bottom bottom",
            toggleClass: {
                targets: ".works_container",
                className: "is-active"
            }
        });
    }
}

// view transition対策
document.addEventListener("astro:page-load", () => {
    indexJs();
});