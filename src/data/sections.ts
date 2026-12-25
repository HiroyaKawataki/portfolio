// トップページの各セクション(ヘッダーメニューとフッターで共通)
// セクションを増やす・名前を変える時はここだけ直せば両方に反映される
export const sections = [
    { id: "page-top", main: "Top", sub: "ページトップ" },
    { id: "about", main: "About", sub: "私について" },
    { id: "skills", main: "Skills", sub: "習得技術" },
    { id: "works", main: "Works", sub: "作品" },
];

// トップページのセクションへのURL
export const sectionUrl = (id: string) => `${import.meta.env.BASE_URL}/#${id}`;
