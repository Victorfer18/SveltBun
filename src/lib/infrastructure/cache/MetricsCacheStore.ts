import type { CacheMetrics, CacheStore } from '$lib/domain/cache/CacheStore';

export class MetricsCacheStore implements CacheStore {
	private hits = 0;
	private misses = 0;

	constructor(private readonly inner: CacheStore) {}

	async get<T>(key: string): Promise<T | null> {
		const value = await this.inner.get<T>(key);
		if (value === null) this.misses += 1;
		else this.hits += 1;
		return value;
	}

	async set<T>(key: string, value: T, ttlMs: number): Promise<void> {
		await this.inner.set(key, value, ttlMs);
	}

	async delete(key: string): Promise<void> {
		await this.inner.delete(key);
	}

	async clear(): Promise<void> {
		await this.inner.clear();
		this.hits = 0;
		this.misses = 0;
	}

	getMetrics(): CacheMetrics {
		const total = this.hits + this.misses;
		return { hits: this.hits, misses: this.misses, hitRate: total === 0 ? 0 : this.hits / total };
	}
}
