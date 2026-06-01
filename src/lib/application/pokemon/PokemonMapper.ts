import type { Pokemon } from '$lib/domain/pokemon/Pokemon';

export interface PokemonSummaryDto {
	id: number;
	name: string;
	sprite: string;
	types: string[];
}

export interface PokemonDetailDto {
	id: number;
	name: string;
	sprite: string;
	types: string[];
	stats: { name: string; baseValue: number }[];
	height: number;
	weight: number;
}

export interface PokemonListDto {
	items: PokemonSummaryDto[];
	total: number;
	limit: number;
	offset: number;
}

export function toPokemonSummaryDto(pokemon: {
	id: { value: number };
	name: string;
	sprite: string;
	types: readonly { value: string }[];
}): PokemonSummaryDto {
	return {
		id: pokemon.id.value,
		name: pokemon.name,
		sprite: pokemon.sprite,
		types: pokemon.types.map((t) => t.value)
	};
}

export function toPokemonDetailDto(pokemon: Pokemon): PokemonDetailDto {
	return {
		id: pokemon.id.value,
		name: pokemon.name,
		sprite: pokemon.sprite,
		types: pokemon.types.map((t) => t.value),
		stats: pokemon.stats.map((s) => ({ name: s.name, baseValue: s.baseValue })),
		height: pokemon.height,
		weight: pokemon.weight
	};
}

export function toPokemonListDto(result: {
	items: readonly {
		id: { value: number };
		name: string;
		sprite: string;
		types: readonly { value: string }[];
	}[];
	total: number;
	limit: number;
	offset: number;
}): PokemonListDto {
	return {
		items: result.items.map(toPokemonSummaryDto),
		total: result.total,
		limit: result.limit,
		offset: result.offset
	};
}
