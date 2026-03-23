// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
    integrations: [
        starlight({
            title: 'CTF Writeups',
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Remlej9' }],
            sidebar: [
                {
                    label: 'Competitions',
                    items: [
                        {
                            label: 'SCSC2026', 
                            autogenerate: { directory: 'competitions/SCSC2026' } 
                        },
                    ]
                },
            ],
        }),
    ],
});