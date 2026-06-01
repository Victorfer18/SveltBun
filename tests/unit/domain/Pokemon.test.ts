import { describe, expect, test } from 'bun:test';
import { Pokemon } from '$lib/domain/pokemon/Pokemon';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { PokemonType } from '$lib/domain/pokemon/PokemonType';
import { Stat } from '$lib/domain/pokemon/Stat';

describe('Pokemon', () => {
	test('normaliza nome para lowercase', () => {
		const pokemon = Pokemon.create({
			id: PokemonId.create(25),
			name: 'Pikachu',
			sprite: 'https://example.com/25.png',
			types: [PokemonType.create('electric')],
			stats: [Stat.create('speed', 90)],
			height: 4,
			weight: 60
		});

		expect(pokemon.name).toBe('pikachu');
	});
});
