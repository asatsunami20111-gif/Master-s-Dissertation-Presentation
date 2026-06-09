import type { Component } from 'svelte';

type FigureMetadata = {
	label: string;
	image: string;
	alt: string;
};

type ResolvedFigureMetadata = FigureMetadata & {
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

type ResolvedSlideMetadata = Omit<SlideMetadata, 'figures'> & {
	figures?: ResolvedFigureMetadata[];
};

type SlideModule = {
	default: Component;
	metadata: SlideMetadata;
};

const modules = import.meta.glob<SlideModule>('../content/slides/*.svx', { eager: true });
const imageModules = import.meta.glob<string>('../lib/assets/figures/*.png', {
	eager: true,
	query: '?url',
	import: 'default'
});

function resolveFigures(figures: FigureMetadata[] | undefined): ResolvedFigureMetadata[] | undefined {
	return figures?.map((figure) => ({
		...figure,
		src: imageModules[`../lib/assets/figures/${figure.image}`] ?? ''
	}));
}

export function load() {
	const slides = Object.entries(modules)
		.map(([path, module]) => ({
			path,
			component: module.default,
			metadata: {
				...module.metadata,
				figures: resolveFigures(module.metadata.figures)
			} satisfies ResolvedSlideMetadata
		}))
		.sort((a, b) => a.metadata.order - b.metadata.order);

	return { slides };
}
