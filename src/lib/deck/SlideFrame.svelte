<script lang="ts">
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

	let {
		metadata,
		slideNumber,
		total,
		progress,
		children
	}: {
		metadata: SlideMetadata;
		slideNumber: number;
		total: number;
		progress: number;
		children: import('svelte').Snippet;
	} = $props();

	let activeFigure = $state<FigureMetadata | null>(null);
	let closeButton = $state<HTMLButtonElement>();
	let lastFocusedElement: HTMLElement | null = null;

	const progressLabel = $derived(`${slideNumber} of ${total}`);

	function openFigure(figure: FigureMetadata) {
		lastFocusedElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
		activeFigure = figure;
		setTimeout(() => closeButton?.focus(), 0);
	}

	function closeFigure() {
		activeFigure = null;
		setTimeout(() => lastFocusedElement?.focus(), 0);
	}

	function handleModalKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			event.preventDefault();
			closeFigure();
		}
	}
</script>

<section class={["slide", `layout-${metadata.layout}`, `accent-${metadata.accent}`]} aria-label={metadata.title}>
	<header class="slide__meta" aria-label="Slide metadata">
		<p>{metadata.kicker}</p>
		<p>{progressLabel}</p>
	</header>

	<div class="slide__rule" style:--progress={`${progress}%`} aria-hidden="true"></div>

	<div class="slide__content">
		{@render children()}

		{#if metadata.figures?.length}
			<footer class="slide__figures" aria-label="Referenced figures">
				{#each metadata.figures as figure (figure.label)}
					<button type="button" class="figure-trigger" onclick={() => openFigure(figure)}>
						<span>{figure.label}</span>
						<strong>Click to see more</strong>
					</button>
				{/each}
			</footer>
		{/if}
	</div>
</section>

{#if activeFigure}
	<div
		class="figure-modal"
		role="dialog"
		aria-modal="true"
		aria-labelledby="figure-modal-title"
		tabindex="-1"
		onkeydown={handleModalKeydown}
	>
		<button class="figure-modal__backdrop" type="button" aria-label="Close figure view" onclick={closeFigure}></button>
		<article class="figure-modal__panel">
			<header class="figure-modal__header">
				<h2 id="figure-modal-title">{activeFigure.label}</h2>
				<button bind:this={closeButton} type="button" onclick={closeFigure}>Close</button>
			</header>
			<img src={activeFigure.src} alt={activeFigure.alt} />
		</article>
	</div>
{/if}
