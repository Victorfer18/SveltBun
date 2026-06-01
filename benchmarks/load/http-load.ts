/**
 * Teste de carga HTTP com Bun (sem k6).
 *
 * 1. Terminal A: bun run dev   (ou bun run preview após build)
 * 2. Terminal B: bun run bench:load
 *
 * Env:
 *   LOAD_URL=http://localhost:5173/api/pokemon/25
 *   LOAD_REQUESTS=200
 *   LOAD_CONCURRENCY=50
 */
const BASE_URL = process.env.LOAD_URL ?? 'http://localhost:5173/api/pokemon/25';
const TOTAL_REQUESTS = Number(process.env.LOAD_REQUESTS ?? '200');
const CONCURRENCY = Number(process.env.LOAD_CONCURRENCY ?? '50');

function percentile(sorted: number[], p: number): number {
	const index = Math.ceil((p / 100) * sorted.length) - 1;
	return sorted[Math.max(0, index)] ?? 0;
}

async function fetchOnce(): Promise<{ ok: boolean; ms: number }> {
	const start = performance.now();
	try {
		const res = await fetch(BASE_URL);
		return { ok: res.ok, ms: performance.now() - start };
	} catch {
		return { ok: false, ms: performance.now() - start };
	}
}

async function runBatch(count: number): Promise<{ ok: boolean; ms: number }[]> {
	return Promise.all(Array.from({ length: count }, () => fetchOnce()));
}

console.log(`\nLoad test: ${BASE_URL}`);
console.log(`Requests: ${TOTAL_REQUESTS} | Concurrency: ${CONCURRENCY}\n`);

const allLatencies: number[] = [];
let failures = 0;
const started = performance.now();

for (let done = 0; done < TOTAL_REQUESTS; done += CONCURRENCY) {
	const batchSize = Math.min(CONCURRENCY, TOTAL_REQUESTS - done);
	const results = await runBatch(batchSize);
	for (const r of results) {
		allLatencies.push(r.ms);
		if (!r.ok) failures += 1;
	}
}

const elapsedSec = (performance.now() - started) / 1000;
const sorted = [...allLatencies].sort((a, b) => a - b);
const avg = allLatencies.reduce((a, b) => a + b, 0) / allLatencies.length;

console.log('--- Resultados ---');
console.log(`Tempo total:     ${elapsedSec.toFixed(2)}s`);
console.log(`Req/s:           ${(TOTAL_REQUESTS / elapsedSec).toFixed(1)}`);
console.log(`Falhas:          ${failures}`);
console.log(`Latência média:  ${avg.toFixed(1)}ms`);
console.log(`p50:             ${percentile(sorted, 50).toFixed(1)}ms`);
console.log(`p95:             ${percentile(sorted, 95).toFixed(1)}ms`);
console.log(`p99:             ${percentile(sorted, 99).toFixed(1)}ms`);
console.log('\nDica: rode 2x seguidas — na 2ª o cache deve baixar p95.\n');

if (failures === TOTAL_REQUESTS) {
	console.error('Nenhuma request OK. O servidor está rodando? (bun run dev)');
	process.exit(1);
}
