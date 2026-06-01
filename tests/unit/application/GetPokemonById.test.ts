import { describe, expect, test } from 'bun:test';
import { GetPokemonById } from '$lib/application/pokemon/GetPokemonById';
import { PokemonNotFoundError } from '$lib/domain/pokemon/errors/PokemonNotFoundError';
import { Pokemon } from '$lib/domain/pokemon/Pokemon';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { PokemonType } from '$lib/domain/pokemon/PokemonType';
import { Stat } from '$lib/domain/pokemon/Stat';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';

const fakePokemon = Pokemon.create({
	id: PokemonId.create(25),
	name: 'pikachu',
	sprite: 'https://example.com/25.png',
	types: [PokemonType.create('electric')],
	stats: [Stat.create('speed', 90)],
	height: 4,
	weight: 60
});

function createMockRepo(overrides: Partial<PokemonRepository> = {}): PokemonRepository {
	return {
		findById: async () => fakePokemon,
		findByName: async () => fakePokemon,
		list: async () => ({ items: [], total: 0, limit: 20, offset: 0 }),
		...overrides
	};
}

describe('GetPokemonById', () => {
	test('retorna DTO quando pokemon existe', async () => {
		const useCase = new GetPokemonById(createMockRepo());
		const result = await useCase.execute(PokemonId.create(25));

		expect(result.id).toBe(25);
		expect(result.name).toBe('pikachu');
		expect(result.types).toEqual(['electric']);
	});

	test('lança PokemonNotFoundError quando não existe', async () => {
		const useCase = new GetPokemonById(createMockRepo({ findById: async () => null }));

		await expect(useCase.execute(PokemonId.create(99999))).rejects.toThrow(PokemonNotFoundError);
	});
});
