<script lang="ts">
	import DeckShell from '$lib/deck/DeckShell.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>Future Fabrics Expo interview deck</title>
	<meta
		name="description"
		content="A static Svelte interview deck about material research, circular fashion, and evidence-aware coordination."
	/>
</svelte:head>

<DeckShell slides={data.slides} />
