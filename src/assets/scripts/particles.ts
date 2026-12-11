import { tsParticles, type ISourceOptions } from "@tsparticles/engine";
// 使う機能だけを読み込む
import { loadBasic } from "@tsparticles/basic";
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity";
import { loadParticlesLinksInteraction } from "@tsparticles/interaction-particles-links";
import { loadExternalPushInteraction } from "@tsparticles/interaction-external-push";

// 背景パーティクルの共通部分(index.js と work.js から読み込む)

export { tsParticles };

// tsParticlesの機能の登録(完了を待ってから load する)
export const particlesReady = (async () => {
    await loadBasic(tsParticles);
    await loadInteractivityPlugin(tsParticles);
    await Promise.all([
        loadParticlesLinksInteraction(tsParticles),
        loadExternalPushInteraction(tsParticles),
    ]);
})();

// 視差効果を減らす設定(背景パーティクルの移動を止める)
export const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 暗い背景(一覧ページのWorksと作品ページ上部)で共通の設定
// 色や数を変えるときはここだけ直せば両方に反映される
const worksParticlesColor = "#f0f0f0";
export const worksTsParticles: ISourceOptions = {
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
};
