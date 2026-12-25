import { tsParticles } from "@tsparticles/engine";
// 使う機能だけを読み込む
import { loadBasic } from "@tsparticles/basic";
import { loadInteractivityPlugin } from "@tsparticles/plugin-interactivity";
import { loadExternalPushInteraction } from "@tsparticles/interaction-external-push";

// 背景パーティクルの共通部分(hero-particles.ts から読み込む)

export { tsParticles };

// tsParticlesの機能の登録(完了を待ってから load する)
export const particlesReady = (async () => {
    await loadBasic(tsParticles);
    await loadInteractivityPlugin(tsParticles);
    await loadExternalPushInteraction(tsParticles);
})();

// 視差効果を減らす設定(背景パーティクルの移動を止める)
export const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
