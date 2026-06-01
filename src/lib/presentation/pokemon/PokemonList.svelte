<script lang="ts">
	import PokemonCard from './PokemonCard.svelte';
	import type { PokemonSummaryDto } from '$lib/application/pokemon/PokemonMapper';

	let { items }: { items: PokemonSummaryDto[] } = $props();
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
	{#each items as pokemon (pokemon.id)}
		<PokemonCard
			name={pokemon.name}
			types={pokemon.types}
			sprite={pokemon.sprite}
			href="/pokemon/{pokemon.id}"
		/>
	{/each}
</div>
