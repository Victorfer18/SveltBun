<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import LoginForm from './LoginForm.svelte';

	const { Story } = defineMeta({
		title: 'Auth/LoginForm',
		component: LoginForm,
		tags: ['autodocs'],
		args: {
			error: null,
			email: 'trainer@pokedex.dev',
			password: ''
		}
	});
</script>

<Story name="Default" />

<Story name="Com erro" args={{ error: 'E-mail ou senha' }} />
