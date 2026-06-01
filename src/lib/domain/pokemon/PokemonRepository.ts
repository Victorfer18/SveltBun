import type { Pokemon, PokemonListResult } from './Pokemon';
import type { PokemonId } from './PokemonId';

export interface PokemonRepository {
	findById(id: PokemonId): Promise<Pokemon | null>;
	findByName(name: string): Promise<Pokemon | null>;
	list(limit: number, offset: number): Promise<PokemonListResult>;
}
