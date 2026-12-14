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
            // 本文400、カテゴリ・作品ページの小見出し500、作品ページのタイトル600
            weights: ["400 600"],
            styles: ["normal"],
        },
        {
            provider: fontProviders.google(),
            name: 'Michroma',
            cssVariable: '--font-title',
            // ファーストビューのタイトルのみ(400の通常体だけ)
            styles: ["normal"],
        },
        {
            provider: fontProviders.google(),
            name: 'Zen Kaku Gothic Antique',
            cssVariable: '--font-sub1',
            weights: ["400"],
            styles: ["normal"],
        },
        {
            provider: fontProviders.google(),
            name: 'Noto Sans JP',
            cssVariable: '--font-sub2',
            // Skillsのカテゴリ見出しのみ
            weights: ["400"],
            styles: ["normal"],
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