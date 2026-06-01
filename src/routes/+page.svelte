<script lang="ts">
	import type { PageData } from './$types';
	import PokemonList from '$lib/presentation/pokemon/PokemonList.svelte';
	import { goto } from '$app/navigation';

	let { data }: { data: PageData } = $props();

	let search = $state('');

	function handleSearch(event: SubmitEvent) {
		event.preventDefault();
		const query = search.trim().toLowerCase();
		if (query) goto(`/pokemon/${query}`);
	}
</script>

<main class="mx-auto max-w-6xl px-4 py-8">
	<header class="mb-8 text-center">
		<h1 class="text-4xl font-bold text-red-600">Pokédex</h1>
		<p class="mt-2 text-slate-600">SvelteKit + Bun · DDD · Cache · PokeAPI</p>
	</header>

	<form onsubmit={handleSearch} class="mx-auto mb-8 flex max-w-md gap-2">
		<input
			type="search"
			bind:value={search}
			placeholder="Buscar por nome (ex: pikachu)"
			class="flex-1 rounded-lg border border-slate-300 px-4 py-2 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
		/>
		<button
			type="submit"
			class="rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
		>
			Buscar
		</button>
	</form>

	<div class="mb-4 flex items-center justify-between text-sm text-slate-500">
		<span>Total: {data.list.total.toLocaleString()} Pokémon</span>
		<a href="/api/metrics/cache" class="text-red-600 hover:underline" target="_blank">
			Métricas de cache →
		</a>
	</div>

	<PokemonList items={data.list.items} />

	<nav class="mt-8 flex justify-center gap-4">
		{#if data.list.offset > 0}
			<a
				href="/?offset={Math.max(0, data.list.offset - data.list.limit)}"
				class="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
			>
				← Anterior
			</a>
		{/if}
		{#if data.list.offset + data.list.limit < data.list.total}
			<a
				href="/?offset={data.list.offset + data.list.limit}"
				class="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-100"
			>
				Próximo →
			</a>
		{/if}
	</nav>
</main>
