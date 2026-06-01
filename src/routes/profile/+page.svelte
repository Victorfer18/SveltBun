<script lang="ts">
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<main class="mx-auto max-w-lg px-4 py-12">
	<article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
		<h1 class="text-2xl font-bold text-slate-900">Perfil protegido</h1>
		<p class="mt-2 text-slate-600">Rota que exige login — útil para testar auth.</p>

		<dl class="mt-6 space-y-2 text-sm">
			<div class="flex gap-2">
				<dt class="font-medium text-slate-500">Nome:</dt>
				<dd>{data.user.name}</dd>
			</div>
			<div class="flex gap-2">
				<dt class="font-medium text-slate-500">E-mail:</dt>
				<dd>{data.user.email}</dd>
			</div>
		</dl>

		<form method="POST" action="/logout" class="mt-6">
			<button type="submit" class="rounded-lg border border-slate-300 px-4 py-2 hover:bg-slate-50">
				Sair
			</button>
		</form>
	</article>
</main>
