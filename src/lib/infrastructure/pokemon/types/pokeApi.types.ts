export interface PokeApiPokemonResponse {
	id: number;
	name: string;
	height: number;
	weight: number;
	sprites: {
		front_default: string | null;
		other?: { 'official-artwork'?: { front_default: string | null } };
	};
	types: { type: { name: string } }[];
	stats: { base_stat: number; stat: { name: string } }[];
}

export interface PokeApiListResponse {
	count: number;
	results: { name: string; url: string }[];
}

export interface PokeApiListItemResponse {
	id: number;
	name: string;
	sprites: { front_default: string | null };
	types?: { type: { name: string } }[];
}
