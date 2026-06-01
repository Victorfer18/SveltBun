export class PokemonNotFoundError extends Error {
	constructor(id: number | string) {
		super(`Pokemon not found: ${id}`);
		this.name = 'PokemonNotFoundError';
	}
}
