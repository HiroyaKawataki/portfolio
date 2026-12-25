// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub PagesのURLは、リポジトリ名の大文字・小文字まで区別する。
// 公開時(GitHub Actions)は実際のリポジトリ名を使い、手元では下の名前を使う
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1] ?? 'portfolio';

// https://astro.build/config
export default defineConfig({
    site: 'https://HiroyaKawataki.github.io',
    base: `/${repositoryName}`,
    devToolbar: {
        enabled: false
    },
    fonts: [
        {
            provider: fontProviders.google(),
            name: 'M PLUS 2',
            cssVariable: '--font-m-plus-2',
            // 本文400、小見出し・リンク700(可変フォントなので1つのファイルで足りる)
            weights: ["400 700"],
            styles: ["normal"],
        },
        {
            provider: fontProviders.google(),
            name: 'Michroma',
            cssVariable: '--font-michroma',
            // ファーストビューのタイトルのみ(400の通常体だけ)
            styles: ["normal"],
        },
        {
            // 英字の見出し用。横幅(font-stretch)も変えられるファイルを使い、
            // ファーストビューのMichromaに近い、横に広い字形にする
            provider: fontProviders.local(),
            name: 'Archivo',
            cssVariable: '--font-archivo',
            options: {
                variants: [{
                    src: ['./node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'],
                    weight: '100 900',
                    stretch: '62% 125%',
                    style: 'normal',
                }],
            },
        },
    ],

    integrations: [mdx(), react()],

    vite: {
        plugins: [tailwindcss()],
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
