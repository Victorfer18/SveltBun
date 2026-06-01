<script lang="ts">
	let {
		name,
		types,
		sprite,
		href,
		cached = false
	}: {
		name: string;
		types: string[];
		sprite: string;
		href: string;
		cached?: boolean;
	} = $props();
</script>

<a
	{href}
	class="group block rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-red-300 hover:shadow-md"
>
	{#if cached}
		<span class="mb-2 inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
			CACHE HIT
		</span>
	{/if}
	<img src={sprite} alt={name} class="mx-auto h-24 w-24 object-contain" loading="lazy" />
	<h2 class="mt-2 text-center text-lg font-semibold capitalize text-slate-800 group-hover:text-red-600">
		{name}
	</h2>
	<div class="mt-2 flex flex-wrap justify-center gap-1">
		{#each types as type (type)}
			<span class="rounded-full bg-slate-100 px-2 py-0.5 text-xs capitalize text-slate-600">{type}</span>
		{/each}
	</div>
</a>
