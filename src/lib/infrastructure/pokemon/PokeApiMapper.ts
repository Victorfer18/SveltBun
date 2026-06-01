import { Pokemon, type PokemonListResult, type PokemonSummary } from '$lib/domain/pokemon/Pokemon';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { PokemonType } from '$lib/domain/pokemon/PokemonType';
import { Stat } from '$lib/domain/pokemon/Stat';
import type {
	PokeApiListItemResponse,
	PokeApiListResponse,
	PokeApiPokemonResponse
} from './types/pokeApi.types';

const FALLBACK_SPRITE =
	'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png';

export function mapPokeApiToPokemon(raw: PokeApiPokemonResponse): Pokemon {
	const sprite =
		raw.sprites.other?.['official-artwork']?.front_default ??
		raw.sprites.front_default ??
		FALLBACK_SPRITE;

	return Pokemon.create({
		id: PokemonId.create(raw.id),
		name: raw.name,
		sprite,
		types: raw.types.map((e) => PokemonType.create(e.type.name)),
		stats: raw.stats.map((e) => Stat.create(e.stat.name, e.base_stat)),
		height: raw.height,
		weight: raw.weight
	});
}

export function mapPokeApiListItem(raw: PokeApiListItemResponse): PokemonSummary {
	return {
		id: PokemonId.create(raw.id),
		name: raw.name,
		sprite: raw.sprites.front_default ?? FALLBACK_SPRITE,
		types: raw.types?.map((e) => PokemonType.create(e.type.name)) ?? []
	};
}

export function extractIdFromUrl(url: string): number {
	const match = url.match(/\/pokemon\/(\d+)\/?$/);
	if (!match) throw new Error(`Invalid pokemon URL: ${url}`);
	return Number.parseInt(match[1], 10);
}

export function mapPokeApiList(
	response: PokeApiListResponse,
	items: PokemonSummary[],
	limit: number,
	offset: number
): PokemonListResult {
	return { items, total: response.count, limit, offset };
}
