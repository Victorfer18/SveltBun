import { container } from '$lib/composition/container';
import { PokemonNotFoundError } from '$lib/domain/pokemon/errors/PokemonNotFoundError';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { json, error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ params, setHeaders }) => {
	setHeaders({
		'cache-control': 'public, max-age=60, s-maxage=300'
	});

	try {
		const id = PokemonId.fromString(params.id);
		const pokemon = await container.getPokemonById.execute(id);
		return json(pokemon);
	} catch (err) {
		if (err instanceof PokemonNotFoundError) {
			error(404, 'Not found');
		}
		throw err;
	}
};
