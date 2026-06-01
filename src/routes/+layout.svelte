<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/favicon.svg';
	import type { LayoutData } from './$types';

	let { children, data }: { children: import('svelte').Snippet; data: LayoutData } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<header class="border-b border-slate-200 bg-white">
	<nav class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
		<a href="/" class="text-lg font-bold text-red-600">Pokédex</a>
		<div class="flex items-center gap-4 text-sm">
			<a href="/login" class="text-slate-600 hover:text-red-600">Login</a>
			<a href="/profile" class="text-slate-600 hover:text-red-600">Perfil</a>
			{#if data.user}
				<span class="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-700">{data.user.name}</span>
			{/if}
		</div>
	</nav>
</header>

{@render children()}
