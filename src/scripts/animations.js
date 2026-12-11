import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let pageContext;
let pageMedia;
let initialized = false;

function animateHomeIntro(isMobile) {
	const hero = document.querySelector('.hero');

	if (!hero) return;

	const title = hero.querySelector('h1');
	const subtitle = hero.querySelector('.hero-copy');
	const buttons = hero.querySelectorAll('.hero-content .button');
	const image = hero.querySelector('.hero-image');
	const distance = isMobile ? 18 : 30;
	const timeline = gsap.timeline();

	if (image) {
		gsap.fromTo(
			image,
			{ scale: 1.09 },
			{ scale: 1.015, duration: 1.8, ease: 'power2.out' },
			0,
		);
	}

	if (title) {
		timeline.fromTo(
			title,
			{ autoAlpha: 0, y: distance },
			{ autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' },
			0,
		);
	}

	if (subtitle) {
		timeline.fromTo(
			subtitle,
			{ autoAlpha: 0, y: distance / 2 },
			{ autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out' },
			0.2,
		);
	}

	if (buttons.length > 0) {
		timeline.fromTo(
			buttons,
			{ autoAlpha: 0, y: 12 },
			{ autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
			0.4,
		);
	}
}

function animatePageHeader(isMobile) {
	const header = document.querySelector('.page-header');

	if (!header) return;

	const elements = [
		header.querySelector('.eyebrow'),
		header.querySelector('h1'),
		header.querySelector('.page-header-description'),
	].filter(Boolean);

	if (elements.length === 0) return;

	gsap.fromTo(
		elements,
		{ autoAlpha: 0, y: isMobile ? 14 : 22 },
		{ autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.12, ease: 'power2.out' },
	);
}

function animateReveals(isMobile) {
	const elements = [
		...new Set(
			gsap.utils.toArray(
				'.reveal, .intro-copy, .section-heading, .page-header > *, .visitor-guide-intro > *, .guide-card, .inquiry-copy, .inquiry-form, .visit h2, .visit .button',
			),
		),
	];

	if (elements.length === 0) return;

	gsap.set(elements, { autoAlpha: 0, y: isMobile ? 16 : 26 });

	const tweens = [];
	const triggers = ScrollTrigger.batch(elements, {
		start: 'top 88%',
		once: true,
		onEnter: (batch) => {
			tweens.push(gsap.to(batch, {
				autoAlpha: 1,
				y: 0,
				duration: 0.6,
				stagger: 0.08,
				ease: 'power2.out',
			}));
		},
	});

	const fallback = window.setTimeout(() => {
		const remaining = elements.filter((element) => {
			const rect = element.getBoundingClientRect();
			return rect.top < window.innerHeight || rect.bottom < 0;
		});
		if (remaining.length > 0) {
			tweens.push(gsap.to(remaining, {
				autoAlpha: 1,
				y: 0,
				duration: 0.5,
				stagger: 0.05,
				ease: 'power2.out',
			}));
		}
	}, 1500);

	window.requestAnimationFrame(() => ScrollTrigger.refresh());

	return () => {
		window.clearTimeout(fallback);
		tweens.forEach((tween) => tween.revert());
		triggers.forEach((trigger) => trigger.kill());
	};
}

function addScrollProgress() {
	const progressBar = document.createElement('div');
	progressBar.className = 'scroll-progress';
	progressBar.setAttribute('role', 'progressbar');
	progressBar.setAttribute('aria-label', 'Page scroll progress');
	progressBar.setAttribute('aria-valuemin', '0');
	progressBar.setAttribute('aria-valuemax', '100');
	progressBar.setAttribute('aria-valuenow', '0');
	document.body.append(progressBar);

	gsap.to(progressBar, {
		scaleX: 1,
		ease: 'none',
		scrollTrigger: {
			trigger: document.documentElement,
			start: 'top top',
			end: 'max',
			scrub: true,
			onUpdate: (self) => {
				progressBar.setAttribute('aria-valuenow', String(Math.round(self.progress * 100)));
			},
		},
	});

	return () => progressBar.remove();
}

function initializeAnimations() {
	if (initialized || !document.body) return;

	initialized = true;
	pageContext = gsap.context(() => {
		pageMedia = gsap.matchMedia();
		pageMedia.add(
			{
				isMobile: '(max-width: 767px)',
				reducedMotion: '(prefers-reduced-motion: reduce)',
			},
			({ conditions }) => {
				if (conditions.reducedMotion) return;

				const cleanupProgress = addScrollProgress();
				const cleanupReveals = animateReveals(conditions.isMobile);
				animateHomeIntro(conditions.isMobile);
				animatePageHeader(conditions.isMobile);

				return () => {
					cleanupReveals?.();
					cleanupProgress();
				};
			},
		);
	}, document.body);
}

function cleanupAnimations() {
	if (!initialized) return;

	pageMedia?.revert();
	pageContext?.revert();
	pageMedia = undefined;
	pageContext = undefined;
	initialized = false;
}

document.addEventListener('astro:before-swap', cleanupAnimations);
document.addEventListener('astro:page-load', initializeAnimations);
window.addEventListener('pagehide', cleanupAnimations);
window.addEventListener('pageshow', initializeAnimations);

if (document.readyState === 'loading') {
	document.addEventListener('DOMContentLoaded', initializeAnimations, { once: true });
} else {
	initializeAnimations();
}
