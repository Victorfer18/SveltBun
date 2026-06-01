<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import PokemonCard from './PokemonCard.svelte';

	const { Story } = defineMeta({
		title: 'Pokemon/PokemonCard',
		component: PokemonCard,
		tags: ['autodocs'],
		args: {
			name: 'pikachu',
			types: ['electric'],
			sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png',
			href: '#',
			cached: false
		}
	});
</script>

<Story name="Default" />

<Story name="Com cache hit" args={{ cached: true }} />

<Story
	name="Charizard"
	args={{
		name: 'charizard',
		types: ['fire', 'flying'],
		sprite: 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png'
	}}
/>
