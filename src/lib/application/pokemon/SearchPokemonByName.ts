import { PokemonNotFoundError } from '$lib/domain/pokemon/errors/PokemonNotFoundError';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import { toPokemonDetailDto, type PokemonDetailDto } from './PokemonMapper';

export class SearchPokemonByName {
	constructor(private readonly repository: PokemonRepository) {}

	async execute(rawName: string): Promise<PokemonDetailDto> {
		const name = rawName.trim().toLowerCase();
		if (!name) throw new PokemonNotFoundError(name);

		const pokemon = await this.repository.findByName(name);
		if (!pokemon) throw new PokemonNotFoundError(name);
		return toPokemonDetailDto(pokemon);
	}
}
