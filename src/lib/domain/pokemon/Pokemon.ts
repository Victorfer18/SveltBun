import type { PokemonId } from './PokemonId';
import type { PokemonType } from './PokemonType';
import type { Stat } from './Stat';

export class Pokemon {
	private constructor(
		readonly id: PokemonId,
		readonly name: string,
		readonly sprite: string,
		readonly types: readonly PokemonType[],
		readonly stats: readonly Stat[],
		readonly height: number,
		readonly weight: number
	) {}

	static create(props: {
		id: PokemonId;
		name: string;
		sprite: string;
		types: readonly PokemonType[];
		stats: readonly Stat[];
		height: number;
		weight: number;
	}): Pokemon {
		return new Pokemon(
			props.id,
			props.name.toLowerCase(),
			props.sprite,
			props.types,
			props.stats,
			props.height,
			props.weight
		);
	}
}

export interface PokemonSummary {
	id: PokemonId;
	name: string;
	sprite: string;
	types: readonly PokemonType[];
}

export interface PokemonListResult {
	items: readonly PokemonSummary[];
	total: number;
	limit: number;
	offset: number;
}
