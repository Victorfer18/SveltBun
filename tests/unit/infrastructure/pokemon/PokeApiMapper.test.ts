import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { mapPokeApiToPokemon } from '$lib/infrastructure/pokemon/PokeApiMapper';
import type { PokeApiPokemonResponse } from '$lib/infrastructure/pokemon/types/pokeApi.types';

const pikachuFixture = JSON.parse(
	readFileSync(join(import.meta.dir, '../../../mocks/pokemon/pikachu.json'), 'utf-8')
) as PokeApiPokemonResponse;

describe('PokeApiMapper', () => {
	test('mapeia resposta da API para entidade Pokemon', () => {
		const pokemon = mapPokeApiToPokemon(pikachuFixture);

		expect(pokemon.id.value).toBe(25);
		expect(pokemon.name).toBe('pikachu');
		expect(pokemon.types.map((t) => t.value)).toEqual(['electric']);
		expect(pokemon.stats.find((s) => s.name === 'speed')?.baseValue).toBe(90);
	});
});
