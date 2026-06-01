/**
 * Benchmark simples: compara latência com e sem cache.
 * Uso: bun run bench:compare
 */
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { InMemoryCacheStore } from '$lib/infrastructure/cache/InMemoryCacheStore';
import { MetricsCacheStore } from '$lib/infrastructure/cache/MetricsCacheStore';
import { CachedPokemonRepository } from '$lib/infrastructure/pokemon/CachedPokemonRepository';
import { PokeApiPokemonRepository } from '$lib/infrastructure/pokemon/PokeApiPokemonRepository';

const ITERATIONS = 50;
const MOCK_DELAY_MS = 10;

async function mockFetch(): Promise<Response> {
	await Bun.sleep(MOCK_DELAY_MS);
	return new Response(
		JSON.stringify({
			id: 25,
			name: 'pikachu',
			height: 4,
			weight: 60,
			sprites: { front_default: 'https://example.com/25.png' },
			types: [{ type: { name: 'electric' } }],
			stats: [{ base_stat: 90, stat: { name: 'speed' } }]
		}),
		{ status: 200 }
	);
}

async function measure(label: string, fn: () => Promise<void>) {
	const start = performance.now();
	await fn();
	const elapsed = performance.now() - start;
	console.log(`${label}: ${elapsed.toFixed(2)}ms`);
	return elapsed;
}

const apiRepo = new PokeApiPokemonRepository(mockFetch);
const cache = new MetricsCacheStore(new InMemoryCacheStore());
const cachedRepo = new CachedPokemonRepository(apiRepo, cache, 60_000);

console.log(`\nBenchmark cache (${ITERATIONS} requests, mock API ${MOCK_DELAY_MS}ms)\n`);

await measure('Sem cache (sempre API)', async () => {
	for (let i = 0; i < ITERATIONS; i++) {
		await apiRepo.findById(PokemonId.create(25));
	}
});

await measure('Com cache (1 miss + 49 hits)', async () => {
	cache.clear();
	for (let i = 0; i < ITERATIONS; i++) {
		await cachedRepo.findById(PokemonId.create(25));
	}
});

const metrics = cache.getMetrics();
console.log(`\nCache: ${metrics.hits} hits, ${metrics.misses} misses, hit rate ${(metrics.hitRate * 100).toFixed(1)}%\n`);
