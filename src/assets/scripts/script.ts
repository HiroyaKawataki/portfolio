// ハンバーガーメニュー
// メニュー内リンクの表示アニメーションはCSS(@starting-style)で実装
const headerMenu = document.querySelector<HTMLDialogElement>("#main-menu");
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
const isInViewport = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
};

// スクロールで表示されるアニメーション(1回だけ再生)
// 見た目と動きはCSS(.js-reveal / .is-inview)で定義
const revealTargets: [selector: string, startPercent: number, skipIfInViewport: boolean][] = [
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
