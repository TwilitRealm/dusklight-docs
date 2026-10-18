// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'Dusklight Documentation',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/TwilitRealm/dusklight-docs' },
				{ icon: 'discord', label: 'Discord', href: 'https://discord.gg/6NpMhefCK9' },
				{ icon: 'external', label: 'Website', href: 'https://twilitrealm.dev' },
			],
			logo: {
				src: "./src/assets/logo-with-mascot-ll.webp"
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
});
