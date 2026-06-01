import { GetPokemonById } from '$lib/application/pokemon/GetPokemonById';
import { GetPokemonList } from '$lib/application/pokemon/GetPokemonList';
import { SearchPokemonByName } from '$lib/application/pokemon/SearchPokemonByName';
import type { CacheMetrics } from '$lib/domain/cache/CacheStore';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import { InMemoryCacheStore } from '$lib/infrastructure/cache/InMemoryCacheStore';
import { MetricsCacheStore } from '$lib/infrastructure/cache/MetricsCacheStore';
import { CachedPokemonRepository } from '$lib/infrastructure/pokemon/CachedPokemonRepository';
import { PokeApiPokemonRepository } from '$lib/infrastructure/pokemon/PokeApiPokemonRepository';

const CACHE_TTL_MS = 5 * 60 * 1000;

let cacheStore: MetricsCacheStore | null = null;
let repository: PokemonRepository | null = null;

function getDeps() {
	if (!repository || !cacheStore) {
		const innerCache = new InMemoryCacheStore();
		cacheStore = new MetricsCacheStore(innerCache);
		repository = new CachedPokemonRepository(
			new PokeApiPokemonRepository(),
			cacheStore,
			CACHE_TTL_MS
		);
	}
	return { repository: repository!, cache: cacheStore! };
}

export const container = {
	get getPokemonById() {
		return new GetPokemonById(getDeps().repository);
	},
	get getPokemonList() {
		return new GetPokemonList(getDeps().repository);
	},
	get searchPokemonByName() {
		return new SearchPokemonByName(getDeps().repository);
	},
	getCacheMetrics(): CacheMetrics {
		return getDeps().cache.getMetrics();
	},
	resetForTests() {
		cacheStore = null;
		repository = null;
	}
};

export function createTestContainer(options?: {
	repository?: PokemonRepository;
	cache?: MetricsCacheStore;
}) {
	const innerCache = new InMemoryCacheStore();
	const metricsCache = options?.cache ?? new MetricsCacheStore(innerCache);
	const repo =
		options?.repository ??
		new CachedPokemonRepository(new PokeApiPokemonRepository(), metricsCache, CACHE_TTL_MS);

	return {
		getPokemonById: new GetPokemonById(repo),
		getPokemonList: new GetPokemonList(repo),
		searchPokemonByName: new SearchPokemonByName(repo),
		cache: metricsCache,
		repository: repo
	};
}
