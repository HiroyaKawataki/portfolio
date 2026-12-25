import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
    works: defineCollection({
        loader: glob({ base: './src/content/works', pattern: '**/*.mdx' }),
        schema: ({ image }) =>z.object({
            title: z.string(),
            publishDate: z.date(),
            thumbnail: z.object({
                url: image(),
                alt: z.string()
            }),
            category1: z.string(),
            category2: z.array(z.string()),
            duration: z.string(),
            technologies: z.array(z.string()),
            gallery: z.array(
                z.object({
                    url: image(),
                    alt: z.string()
                }))
        }),
    }),
};
