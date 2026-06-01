import type { Pokemon, PokemonListResult } from '$lib/domain/pokemon/Pokemon';
import type { PokemonId } from '$lib/domain/pokemon/PokemonId';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import {
	extractIdFromUrl,
	mapPokeApiList,
	mapPokeApiListItem,
	mapPokeApiToPokemon
} from './PokeApiMapper';
import type {
	PokeApiListItemResponse,
	PokeApiListResponse,
	PokeApiPokemonResponse
} from './types/pokeApi.types';

export type FetchFn = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export class PokeApiPokemonRepository implements PokemonRepository {
	constructor(
		private readonly fetchFn: FetchFn = fetch,
		private readonly baseUrl = 'https://pokeapi.co/api/v2'
	) {}

	async findById(id: PokemonId): Promise<Pokemon | null> {
		const response = await this.fetchFn(`${this.baseUrl}/pokemon/${id.value}`);
		if (response.status === 404) return null;
		if (!response.ok) throw new Error(`PokeAPI error: ${response.status}`);
		return mapPokeApiToPokemon((await response.json()) as PokeApiPokemonResponse);
	}

	async findByName(name: string): Promise<Pokemon | null> {
		const response = await this.fetchFn(`${this.baseUrl}/pokemon/${name.toLowerCase()}`);
		if (response.status === 404) return null;
		if (!response.ok) throw new Error(`PokeAPI error: ${response.status}`);
		return mapPokeApiToPokemon((await response.json()) as PokeApiPokemonResponse);
	}

	async list(limit: number, offset: number): Promise<PokemonListResult> {
		const listResponse = await this.fetchFn(
			`${this.baseUrl}/pokemon?limit=${limit}&offset=${offset}`
		);
		if (!listResponse.ok) throw new Error(`PokeAPI error: ${listResponse.status}`);

		const listRaw = (await listResponse.json()) as PokeApiListResponse;
		const items = await Promise.all(
			listRaw.results.map(async (entry) => {
				const id = extractIdFromUrl(entry.url);
				const detailResponse = await this.fetchFn(`${this.baseUrl}/pokemon/${id}`);
				if (!detailResponse.ok) throw new Error(`PokeAPI error: ${detailResponse.status}`);
				return mapPokeApiListItem((await detailResponse.json()) as PokeApiListItemResponse);
			})
		);

		return mapPokeApiList(listRaw, items, limit, offset);
	}
}
