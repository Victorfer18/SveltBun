import { describe, expect, test } from 'bun:test';
import { InMemoryCacheStore } from '$lib/infrastructure/cache/InMemoryCacheStore';

describe('InMemoryCacheStore', () => {
	test('armazena e recupera valor', async () => {
		const cache = new InMemoryCacheStore();
		await cache.set('key', { foo: 'bar' }, 60_000);

		expect(await cache.get('key')).toEqual({ foo: 'bar' });
	});

	test('retorna null para chave inexistente', async () => {
		const cache = new InMemoryCacheStore();
		expect(await cache.get('missing')).toBeNull();
	});

	test('expira após TTL', async () => {
		const cache = new InMemoryCacheStore();
		await cache.set('key', 'value', 1);
		await Bun.sleep(5);

		expect(await cache.get('key')).toBeNull();
	});

	test('clear remove todas as entradas', async () => {
		const cache = new InMemoryCacheStore();
		await cache.set('a', 1, 60_000);
		await cache.set('b', 2, 60_000);
		await cache.clear();

		expect(await cache.get('a')).toBeNull();
		expect(await cache.get('b')).toBeNull();
	});
});
