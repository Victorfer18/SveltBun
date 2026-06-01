import { describe, expect, mock, test } from 'bun:test';
import { Pokemon } from '$lib/domain/pokemon/Pokemon';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { PokemonType } from '$lib/domain/pokemon/PokemonType';
import { Stat } from '$lib/domain/pokemon/Stat';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import { InMemoryCacheStore } from '$lib/infrastructure/cache/InMemoryCacheStore';
import { MetricsCacheStore } from '$lib/infrastructure/cache/MetricsCacheStore';
import { CachedPokemonRepository } from '$lib/infrastructure/pokemon/CachedPokemonRepository';

const fakePokemon = Pokemon.create({
	id: PokemonId.create(25),
	name: 'pikachu',
	sprite: 'https://example.com/25.png',
	types: [PokemonType.create('electric')],
	stats: [Stat.create('speed', 90)],
	height: 4,
	weight: 60
});

describe('CachedPokemonRepository', () => {
	test('segundo acesso usa cache sem chamar inner', async () => {
		const findById = mock(async () => fakePokemon);
		const inner: PokemonRepository = {
			findById,
			findByName: async () => fakePokemon,
			list: async () => ({ items: [], total: 0, limit: 20, offset: 0 })
		};

		const cache = new MetricsCacheStore(new InMemoryCacheStore());
		const repo = new CachedPokemonRepository(inner, cache, 60_000);

		await repo.findById(PokemonId.create(25));
		await repo.findById(PokemonId.create(25));

		expect(findById).toHaveBeenCalledTimes(1);
		expect(cache.getMetrics().hits).toBe(1);
		expect(cache.getMetrics().misses).toBe(1);
	});
});
