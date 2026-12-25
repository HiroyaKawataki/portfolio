// data-no-transition が付いたリンク(ヘッダーメニュー)から移動する時は View Transition を行わない
// URLで判定すると、サーバーのリダイレクト(/portfolio → /portfolio/ など)で一致しなくなるため、
// 「目印付きリンクを同じタブで開く普通のクリックをした」ことを覚えておいて判定する
let skipNextTransition = false;

document.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-no-transition]");
    // Ctrl/⌘/Shift+クリックや target="_blank" は別タブ・別ウィンドウで開くので対象外
    skipNextTransition = !!link
        && event.button === 0
        && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey
        && link.target !== "_blank";
});

// pageswap: ページが切り替わる直前に、遷移元のページで発生する
window.addEventListener("pageswap", (event) => {
    // リンクでの移動(push/replace)の時だけ。ブラウザの戻る・進む(traverse)は通常どおり
    if (skipNextTransition && event.viewTransition && event.activation?.navigationType !== "traverse") {
        event.viewTransition.skipTransition();
    }
    skipNextTransition = false;
});

// 戻るボタンでキャッシュ(bfcache)から復元された時に、前回の状態を残さない
window.addEventListener("pageshow", () => {
    skipNextTransition = false;
});
