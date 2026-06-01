import { InvalidPokemonIdError } from './errors/InvalidPokemonIdError';

export class PokemonId {
	private constructor(readonly value: number) {}

	static create(value: number): PokemonId {
		if (!Number.isInteger(value) || value < 1) {
			throw new InvalidPokemonIdError(value);
		}
		return new PokemonId(value);
	}

	static fromString(raw: string): PokemonId {
		const parsed = Number.parseInt(raw, 10);
		if (Number.isNaN(parsed)) {
			throw new InvalidPokemonIdError(raw);
		}
		return PokemonId.create(parsed);
	}
}
