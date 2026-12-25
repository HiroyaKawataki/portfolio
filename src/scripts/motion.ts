// 表示・退場・視差のアニメーション。見た目と動きはmotion.cssで定義し、ここではclassと変数だけを切り替える
// 表示は、画面の外へ出てから戻ってくるたびに再生する
const revealTargets: [selector: string, startPercent: number][] = [
    // [セレクタ, 発火位置(画面上端から%)]
    [".fade-up", 92], // 下からフェードイン
    [".split-title", 88], // 左から1文字ずつ
    [".meter", 90], // 習得度の輪
    [".footer-menu", 90], // フッターメニュー(ヘッダーメニューと同じ動き)
];

// 退場が終わる線(画面上端からの割合)。motion.cssのview-timelineの12svhと合わせる
const EXIT_LINE = 0.12;

const initMotion = () => {
    const hasScrollTimeline = CSS.supports("animation-timeline: view()");
    // 未対応のブラウザ(Firefoxなど)だけ、進み具合(0〜1)をCSSの変数に入れて同じ見た目にする
    if (!hasScrollTimeline) document.documentElement.classList.add("no-scroll-timeline");

    const clamp = (value: number) => Math.min(1, Math.max(0, value));

    // 動いている要素をそのまま測ると位置がずれるので、offsetTopをたどって元の位置を調べる
    const pageTop = (element: HTMLElement) => {
        let top = 0;
        let node: HTMLElement | null = element;
        while (node) {
            top += node.offsetTop;
            node = node.offsetParent as HTMLElement | null;
        }
        return top;
    };

    const find = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
    const reveals = revealTargets.flatMap(([selector, startPercent]) =>
        find(selector).map((element) => ({
            element, start: startPercent / 100, isShown: false, isBack: false, top: 0, height: 0,
        })),
    );
    const pans = hasScrollTimeline ? [] : find(".pan").map((element) => ({ element, top: 0, height: 0 }));

    const measure = () => {
        [...reveals, ...pans].forEach((item) => {
            item.top = pageTop(item.element);
            item.height = item.element.offsetHeight;
        });
    };

    const update = () => {
        const viewport = window.innerHeight;
        const line = viewport * EXIT_LINE;

        reveals.forEach((item) => {
            const { classList, style } = item.element;
            const top = item.top - window.scrollY;
            const bottom = top + item.height;

            if (item.isShown) {
                const isAbove = bottom <= line;
                if (isAbove || top >= viewport) {
                    // 画面の外へ出たら隠し、次に戻ってきた時に備える
                    item.isShown = false;
                    item.isBack = isAbove;
                    classList.add("js-reveal");
                    classList.remove("is-inview");
                }
            } else {
                if (bottom <= line) item.isBack = true;
                else if (top >= viewport) item.isBack = false;

                // 上から戻る時は、少し見えてから再生する
                const margin = item.isBack ? Math.min(item.height / 2, 80) : 0;
                if (top < viewport * item.start && bottom > line + margin) {
                    item.isShown = true;
                    classList.add("is-inview");
                }
            }
            // 退場の範囲から完全に抜けたら、退場の動きを元に戻す
            if (item.isShown && top >= line) item.isBack = false;

            // .is-backの間は退場の動きを止める(表示のアニメーションと重なるため)
            classList.toggle("is-back", item.isBack);

            if (!hasScrollTimeline) {
                const exit = item.isBack ? 0 : clamp((line - top) / item.height);
                style.setProperty("--exit", exit.toFixed(3));
            }
        });

        pans.forEach(({ element, top, height }) => {
            const cover = clamp((viewport - (top - window.scrollY)) / (viewport + height));
            element.style.setProperty("--cover", cover.toFixed(3));
        });
    };

    measure();
    reveals.forEach((item) => {
        const top = item.top - window.scrollY;
        // 読み込み時にもう見えている要素は、消してから出し直さない(1文字ずつの見出しは再生する)
        const isVisible = top < window.innerHeight && top + item.height > 0;
        if (isVisible && !item.element.matches(".split-title")) item.isShown = true;
        else item.element.classList.add("js-reveal");
    });
    update();

    let ticking = false;
    window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            ticking = false;
            update();
        });
    }, { passive: true });

    // 画像やフォントの読み込みで高さが変わった時も測り直す
    new ResizeObserver(() => {
        measure();
        update();
    }).observe(document.body);
};

// 視差効果を減らす設定の時は、何も隠さず動かさない
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) initMotion();
