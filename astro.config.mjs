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
                        // tsParticlesは機能ごとのファイルを順番に読み込むため、
                        // 1つにまとめて読み込みの往復回数を減らす(スマホ回線での表示を速くする)
                        groups: [
                            { name: 'tsparticles', test: /node_modules[\\/]@tsparticles[\\/]/ },
                        ],
                    },
                },
            },
        },
    },
});