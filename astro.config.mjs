// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Dusklight Documentation',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/TwilitRealm/dusklight-docs' }],
			logo: {
				src: "./src/assets/logo-with-mascot-ll.webp"
			},
			sidebar: [
				{
					label: 'Modding',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'modding/example' },
					],
				},
			],
		}),
	],
});
