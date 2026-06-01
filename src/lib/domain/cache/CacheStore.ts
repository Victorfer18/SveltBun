export interface CacheMetrics {
	hits: number;
	misses: number;
	readonly hitRate: number;
}

export interface CacheStore {
	get<T>(key: string): Promise<T | null>;
	set<T>(key: string, value: T, ttlMs: number): Promise<void>;
	delete(key: string): Promise<void>;
	clear(): Promise<void>;
	getMetrics?(): CacheMetrics;
}
