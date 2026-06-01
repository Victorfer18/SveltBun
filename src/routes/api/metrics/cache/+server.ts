import { container } from '$lib/composition/container';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	const metrics = container.getCacheMetrics();
	return json({
		...metrics,
		hitRatePercent: Math.round(metrics.hitRate * 10000) / 100
	});
};
