import { tsParticles } from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim";

const initParticles = await loadSlim(tsParticles);

const workJs = async () => {
    // work(個別ページ)背景
    const workBg = document.querySelector(".work_bg");

    if (workBg) {
        const workSection = document.getElementById("work-top");
        const workBgColor = getComputedStyle(workSection).backgroundColor;
        workSection.style.setProperty("background-color", "initial");
        const itemColor = "#f0f0f0";

        // tsParticles読み込み待ち
        await initParticles

        // works背景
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
                        "speed": 2
                    }
                },
                "background": {
                    "color": workBgColor
                },
                fullScreen: {
                    enable: false,
                },
                pauseOnOutsideViewport: true,
                pauseOnBlur: true
            },
        });
    }
}

// view transition対策
document.addEventListener("astro:page-load", () => {
    workJs();
});