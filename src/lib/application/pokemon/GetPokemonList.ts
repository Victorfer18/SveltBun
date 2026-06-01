import type { PokemonRepository } from '$lib/domain/pokemon/PokemonRepository';
import { toPokemonListDto, type PokemonListDto } from './PokemonMapper';

export class GetPokemonList {
	constructor(private readonly repository: PokemonRepository) {}

	async execute(limit = 20, offset = 0): Promise<PokemonListDto> {
		const safeLimit = Math.min(Math.max(limit, 1), 100);
		const safeOffset = Math.max(offset, 0);
		return toPokemonListDto(await this.repository.list(safeLimit, safeOffset));
	}
}
