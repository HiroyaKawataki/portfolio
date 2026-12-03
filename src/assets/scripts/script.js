import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const commonJs = () => {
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

    headerMenuCloBtn.addEventListener("click", () => {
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

    // 作品ページ戻るボタン

    // const backBtn = document.getElementById("back-btn");

    // backBtn?.addEventListener("click", () => {
    //     if (history.length > 1) {
    //         history.back();
    //     } else {
    //         location.href = "/";
    //     }
    // });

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
                    start: "top 85%",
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
                    start: "top 85%",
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
                    start: "top 80%",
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

