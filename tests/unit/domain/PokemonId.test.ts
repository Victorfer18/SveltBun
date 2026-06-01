import { describe, expect, test } from 'bun:test';
import { InvalidPokemonIdError } from '$lib/domain/pokemon/errors/InvalidPokemonIdError';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';

describe('PokemonId', () => {
	test('aceita id positivo', () => {
		expect(PokemonId.create(25).value).toBe(25);
	});

	test('rejeita id zero', () => {
		expect(() => PokemonId.create(0)).toThrow(InvalidPokemonIdError);
	});

	test('rejeita id negativo', () => {
		expect(() => PokemonId.create(-1)).toThrow(InvalidPokemonIdError);
	});

	test('fromString converte string numérica', () => {
		expect(PokemonId.fromString('25').value).toBe(25);
	});

	test('fromString rejeita string inválida', () => {
		expect(() => PokemonId.fromString('abc')).toThrow(InvalidPokemonIdError);
	});
});
