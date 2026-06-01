import { container } from '$lib/composition/container';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ url, setHeaders }) => {
	const offset = Number(url.searchParams.get('offset') ?? '0');
	const limit = 20;

	setHeaders({
		'cache-control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=60'
	});

	const list = await container.getPokemonList.execute(limit, offset);

	return { list };
};
