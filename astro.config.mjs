// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from "@astrojs/markdown-satteri";
// import { linkBasePlugin } from "./src/linkBasePlugin";
import starlight from '@astrojs/starlight';

// const SITE_BASE = "/dusklight-docs"; // MUST NOT a trailing slash!

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.twilitrealm.dev',
	// base: SITE_BASE,
	integrations: [
		starlight({
			title: 'Dusklight Documentation',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/TwilitRealm/dusklight-docs' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/6NpMhefCK9' },
				{ icon: 'external', label: 'Website', href: 'https://twilitrealm.dev' },
			],
			logo: {
				src: "./src/assets/logo-with-mascot-ll.webp",
				replacesTitle: true,
			},
			favicon: '/favicon.ico',
			sidebar: [
				{
					label: 'Modding',
					items: [
						'modding/structure',
						'modding/overlay',
						'modding/asset-mods',
						'modding/script-mods',
						'modding/native-mods',
						'modding/hooking',
						{
							label: 'Built-in Services',
							items: [{ autogenerate: { directory: 'modding/services' } }],
						},
					],
				},
			],
		}),
	],
	markdown: {
		processor: satteri({
			// hastPlugins: [linkBasePlugin(SITE_BASE)]
		})
	}
});
