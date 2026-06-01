export class PokemonType {
	private constructor(readonly value: string) {}

	static create(value: string): PokemonType {
		const normalized = value.trim().toLowerCase();
		if (!normalized) throw new Error('Pokemon type cannot be empty');
		return new PokemonType(normalized);
	}
}
