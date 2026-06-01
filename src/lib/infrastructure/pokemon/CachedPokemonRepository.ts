import type { CacheStore } from '$lib/domain/cache/CacheStore';
import type { Pokemon, PokemonListResult } from '$lib/domain/pokemon/Pokemon';
import type { PokemonId } from '$lib/domain/pokemon/PokemonId';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';

export class CachedPokemonRepository implements PokemonRepository {
	constructor(
		private readonly inner: PokemonRepository,
		private readonly cache: CacheStore,
		private readonly ttlMs: number
	) {}

	async findById(id: PokemonId): Promise<Pokemon | null> {
		const key = `pokemon:id:${id.value}`;
		const cached = await this.cache.get<Pokemon>(key);
		if (cached) return cached;

		const pokemon = await this.inner.findById(id);
		if (pokemon) await this.cache.set(key, pokemon, this.ttlMs);
		return pokemon;
	}

	async findByName(name: string): Promise<Pokemon | null> {
		const normalized = name.toLowerCase();
		const key = `pokemon:name:${normalized}`;
		const cached = await this.cache.get<Pokemon>(key);
		if (cached) return cached;

		const pokemon = await this.inner.findByName(normalized);
		if (pokemon) {
			await this.cache.set(key, pokemon, this.ttlMs);
			await this.cache.set(`pokemon:id:${pokemon.id.value}`, pokemon, this.ttlMs);
		}
		return pokemon;
	}

	async list(limit: number, offset: number): Promise<PokemonListResult> {
		const key = `pokemon:list:${limit}:${offset}`;
		const cached = await this.cache.get<PokemonListResult>(key);
		if (cached) return cached;

		const result = await this.inner.list(limit, offset);
		await this.cache.set(key, result, this.ttlMs);
		return result;
	}
}
