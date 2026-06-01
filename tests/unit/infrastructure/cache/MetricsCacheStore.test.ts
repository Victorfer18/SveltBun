import { describe, expect, test } from 'bun:test';
import { InMemoryCacheStore } from '$lib/infrastructure/cache/InMemoryCacheStore';
import { MetricsCacheStore } from '$lib/infrastructure/cache/MetricsCacheStore';

describe('MetricsCacheStore', () => {
	test('conta hits e misses', async () => {
		const cache = new MetricsCacheStore(new InMemoryCacheStore());
		await cache.set('key', 'value', 60_000);

		await cache.get('key');
		await cache.get('key');
		await cache.get('missing');

		const metrics = cache.getMetrics();
		expect(metrics.hits).toBe(2);
		expect(metrics.misses).toBe(1);
		expect(metrics.hitRate).toBeCloseTo(2 / 3);
	});

	test('reset métricas no clear', async () => {
		const cache = new MetricsCacheStore(new InMemoryCacheStore());
		await cache.set('key', 'value', 60_000);
		await cache.get('key');
		await cache.clear();

		const metrics = cache.getMetrics();
		expect(metrics.hits).toBe(0);
		expect(metrics.misses).toBe(0);
	});
});
