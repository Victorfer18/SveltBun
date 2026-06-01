<script lang="ts">
	import type { PageData, ActionData } from './$types';
	import LoginForm from '$lib/presentation/auth/LoginForm.svelte';
	import { DEMO_CREDENTIALS } from '$lib/composition/authContainer';

	let { data, form }: { data: PageData; form: ActionData } = $props();
</script>

<main class="mx-auto max-w-lg px-4 py-12">
	<a href="/" class="text-sm text-red-600 hover:underline">← Voltar</a>

	<div class="mt-6">
		<LoginForm
			error={form?.error}
			email={form?.email ?? DEMO_CREDENTIALS.email}
			password=""
		/>
	</div>

	<aside class="mt-6 rounded-lg bg-slate-100 p-4 text-sm text-slate-600">
		<p class="font-medium text-slate-800">Credenciais demo (POC):</p>
		<p>E-mail: <code>{DEMO_CREDENTIALS.email}</code></p>
		<p>Senha: <code>{DEMO_CREDENTIALS.password}</code></p>
	</aside>

	{#if data.user}
		<p class="mt-4 text-center text-sm text-emerald-600">Você já está logado como {data.user.name}</p>
	{/if}
</main>
