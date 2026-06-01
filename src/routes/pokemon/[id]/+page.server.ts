import { container } from '$lib/composition/container';
import { PokemonNotFoundError } from '$lib/domain/pokemon/errors/PokemonNotFoundError';
import { PokemonId } from '$lib/domain/pokemon/PokemonId';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params, setHeaders }) => {
	const metricsBefore = container.getCacheMetrics();

	setHeaders({
		'cache-control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=60'
	});

	try {
		const numericId = Number.parseInt(params.id, 10);
		const pokemon = Number.isNaN(numericId)
			? await container.searchPokemonByName.execute(params.id)
			: await container.getPokemonById.execute(PokemonId.create(numericId));

		const metricsAfter = container.getCacheMetrics();
		const fromCache = metricsAfter.hits > metricsBefore.hits;

		return { pokemon, fromCache };
	} catch (err) {
		if (err instanceof PokemonNotFoundError) {
			error(404, 'Pokémon não encontrado');
		}
		throw err;
	}
};
