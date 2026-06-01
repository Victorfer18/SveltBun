<script lang="ts">
	let {
		error = null,
		email = '',
		password = ''
	}: {
		error?: string | null;
		email?: string;
		password?: string;
	} = $props();
</script>

<form method="POST" class="mx-auto max-w-sm space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
	<h2 class="text-xl font-semibold text-slate-800">Login</h2>

	{#if error}
		<p class="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p>
	{/if}

	<div>
		<label for="email" class="mb-1 block text-sm font-medium text-slate-700">E-mail</label>
		<input
			id="email"
			name="email"
			type="email"
			required
			value={email}
			class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
		/>
	</div>

	<div>
		<label for="password" class="mb-1 block text-sm font-medium text-slate-700">Senha</label>
		<input
			id="password"
			name="password"
			type="password"
			required
			value={password}
			class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-200"
		/>
	</div>

	<button
		type="submit"
		class="w-full rounded-lg bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
	>
		Entrar
	</button>
</form>
