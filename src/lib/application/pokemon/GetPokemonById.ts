import { PokemonNotFoundError } from '$lib/domain/pokemon/errors/PokemonNotFoundError';
import type { PokemonId } from '$lib/domain/pokemon/PokemonId';
import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import { toPokemonDetailDto, type PokemonDetailDto } from './PokemonMapper';

export class GetPokemonById {
	constructor(private readonly repository: PokemonRepository) {}

	async execute(id: PokemonId): Promise<PokemonDetailDto> {
		const pokemon = await this.repository.findById(id);
		if (!pokemon) throw new PokemonNotFoundError(id.value);
		return toPokemonDetailDto(pokemon);
	}
}
