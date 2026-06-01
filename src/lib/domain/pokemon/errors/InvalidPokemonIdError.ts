export class InvalidPokemonIdError extends Error {
	constructor(value: unknown) {
		super(`Invalid Pokemon ID: ${value}`);
		this.name = 'InvalidPokemonIdError';
	}
}
