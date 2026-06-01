<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<main class="mx-auto max-w-2xl px-4 py-8">
	<a href="/" class="text-sm text-red-600 hover:underline">← Voltar</a>

	<article class="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
		{#if data.fromCache}
			<span class="mb-4 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
				CACHE HIT
			</span>
		{/if}

		<div class="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
			<img src={data.pokemon.sprite} alt={data.pokemon.name} class="h-48 w-48 object-contain" />
			<div class="flex-1">
				<h1 class="text-3xl font-bold capitalize text-slate-900">#{data.pokemon.id} {data.pokemon.name}</h1>
				<div class="mt-2 flex flex-wrap gap-2">
					{#each data.pokemon.types as type (type)}
						<span class="rounded-full bg-red-100 px-3 py-1 text-sm capitalize text-red-700">{type}</span>
					{/each}
				</div>
				<p class="mt-4 text-slate-600">
					Altura: {data.pokemon.height / 10} m · Peso: {data.pokemon.weight / 10} kg
				</p>
			</div>
		</div>

		<section class="mt-8">
			<h2 class="mb-3 text-lg font-semibold text-slate-800">Stats base</h2>
			<div class="space-y-2">
				{#each data.pokemon.stats as stat (stat.name)}
					<div class="flex items-center gap-3">
						<span class="w-28 text-sm capitalize text-slate-600">{stat.name}</span>
						<div class="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
							<div
								class="h-full rounded-full bg-red-500"
								style="width: {Math.min(100, (stat.baseValue / 255) * 100)}%"
							></div>
						</div>
						<span class="w-8 text-right text-sm font-medium">{stat.baseValue}</span>
					</div>
				{/each}
			</div>
		</section>
	</article>
</main>
