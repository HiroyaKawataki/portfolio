// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
    site: 'https://HiroyaKawataki.github.io',
    base: '/portfolio',
    devToolbar: {
        enabled: false
    },
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'M PLUS 2',
            cssVariable: '--font-main',
            weights: ["100 900"],
        },
        {
            provider: fontProviders.google(),
            name: 'Michroma',
            cssVariable: '--font-title',
        },
        {
            provider: fontProviders.google(),
            name: 'Inter',
            cssVariable: '--font-works-decoration',
            weights: ["400"],
            styles: ["italic"],
        },
        {
            provider: fontProviders.google(),
            name: 'Zen Kaku Gothic Antique',
            cssVariable: '--font-sub1',
            weights: ["400"],
        },
        {
            provider: fontProviders.google(),
            name: 'Noto Sans JP',
            cssVariable: '--font-sub2',
            weights: ["100 900"],
        },
    ],

    integrations: [mdx()],

    vite: {
        build: {
            rolldownOptions: {
                output: {
                    codeSplitting: {
                        groups: [
                            {
                                // tsParticles は各プラグインを使う直前に import() し、1つずつ順番に待つため、
                                // 別ファイルに分かれていると通信の往復がプラグインの数だけ発生する。
                                // 1つのファイルにまとめて、ページを開いた時点で全て読み込み済みにする。
                                name: "tsparticles",
                                test: /node_modules[\\/]@tsparticles[\\/]/,
                            },
                        ],
                    },
                },
            },
        },
    },
});