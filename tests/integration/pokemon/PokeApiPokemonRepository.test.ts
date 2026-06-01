import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { PokeApiPokemonRepository } from '$lib/infrastructure/pokemon/PokeApiPokemonRepository';
import type { PokeApiPokemonResponse } from '$lib/infrastructure/pokemon/types/pokeApi.types';

const pikachuFixture = JSON.parse(
	readFileSync(join(import.meta.dir, '../../mocks/pokemon/pikachu.json'), 'utf-8')
) as PokeApiPokemonResponse;

describe('PokeApiPokemonRepository', () => {
	test('findById com mock fetch', async () => {
		const fetchFn = async () =>
			new Response(JSON.stringify(pikachuFixture), { status: 200 });

		const repo = new PokeApiPokemonRepository(fetchFn);
		const pokemon = await repo.findById(PokemonId.create(25));

		expect(pokemon?.name).toBe('pikachu');
	});

	test('findById retorna null em 404', async () => {
		const fetchFn = async () => new Response(null, { status: 404 });
		const repo = new PokeApiPokemonRepository(fetchFn);

		expect(await repo.findById(PokemonId.create(99999))).toBeNull();
	});
});
