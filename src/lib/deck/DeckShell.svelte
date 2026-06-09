<script lang="ts">
	import type { Component } from 'svelte';
	import SlideFrame from './SlideFrame.svelte';

	type FigureMetadata = {
		label: string;
		image: string;
		alt: string;
		src: string;
	};

	type SlideMetadata = {
		title: string;
		kicker: string;
		layout: string;
		accent: 'yellow' | 'cyan';
		order: number;
		source: string;
		figures?: FigureMetadata[];
	};

	type Slide = {
		path: string;
		component: Component;
		metadata: SlideMetadata;
	};

	let { slides }: { slides: Slide[] } = $props();
	let index = $state(0);

	const total = $derived(slides.length);
	const current = $derived(slides[index]);
	const CurrentSlide = $derived(current.component);
	const progress = $derived(total > 1 ? (index / (total - 1)) * 100 : 100);

	function goTo(nextIndex: number) {
		index = Math.min(Math.max(nextIndex, 0), total - 1);
	}

	function handleKeydown(event: KeyboardEvent) {
		if (event.defaultPrevented) return;
		if (event.target instanceof Element && event.target.closest('[role="dialog"]')) return;

		if (['ArrowRight', 'PageDown', ' '].includes(event.key)) {
			event.preventDefault();
			goTo(index + 1);
		}

		if (['ArrowLeft', 'PageUp', 'Backspace'].includes(event.key)) {
			event.preventDefault();
			goTo(index - 1);
		}

		if (event.key === 'Home') goTo(0);
		if (event.key === 'End') goTo(total - 1);
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<main class="deck" aria-label="Future Fabrics Expo interview deck">
	<SlideFrame metadata={current.metadata} slideNumber={index + 1} {total} {progress}>
		<CurrentSlide />
	</SlideFrame>

	<nav class="controls" aria-label="Slide navigation">
		<button onclick={() => goTo(index - 1)} disabled={index === 0}>Previous slide</button>
		<ol aria-label="Slides">
			{#each slides as slide, slideIndex (slide.path)}
				<li>
					<button
						class={[slideIndex === index && 'active']}
						onclick={() => goTo(slideIndex)}
						aria-label={`Open slide ${slideIndex + 1}: ${slide.metadata.title}`}
						aria-current={slideIndex === index ? 'step' : undefined}
					>
						{slideIndex + 1}
					</button>
				</li>
			{/each}
		</ol>
		<button onclick={() => goTo(index + 1)} disabled={index === total - 1}>Next slide</button>
	</nav>
</main>
