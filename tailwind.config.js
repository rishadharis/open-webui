import typography from '@tailwindcss/typography';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: 'class',
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Dialogica brand colors - creative and friendly
				primary: {
					50: 'var(--color-primary-50, #fef2f2)',
					100: 'var(--color-primary-100, #fde3e3)',
					200: 'var(--color-primary-200, #fbcdcd)',
					300: 'var(--color-primary-300, #f7a9a9)',
					400: 'var(--color-primary-400, #f17676)',
					500: 'var(--color-primary-500, #e64c4c)',
					600: 'var(--color-primary-600, #d32f2f)',
					700: 'var(--color-primary-700, #b02525)',
					800: 'var(--color-primary-800, #8b1f1f)',
					900: 'var(--color-primary-900, #6e1a1a)',
					950: 'var(--color-primary-950, #571515)'
				},
				secondary: {
					50: 'var(--color-secondary-50, #f0fdf4)',
					100: 'var(--color-secondary-100, #dcfce7)',
					200: 'var(--color-secondary-200, #bbf7d0)',
					300: 'var(--color-secondary-300, #86efac)',
					400: 'var(--color-secondary-400, #4ade80)',
					500: 'var(--color-secondary-500, #22c55e)',
					600: 'var(--color-secondary-600, #16a34a)',
					700: 'var(--color-secondary-700, #15803d)',
					800: 'var(--color-secondary-800, #166534)',
					900: 'var(--color-secondary-900, #14532d)',
					950: 'var(--color-secondary-950, #052e16)'
				},
				accent: {
					50: 'var(--color-accent-50, #fef7ff)',
					100: 'var(--color-accent-100, #fceaff)',
					200: 'var(--color-accent-200, #f9d8ff)',
					300: 'var(--color-accent-300, #f3b8ff)',
					400: 'var(--color-accent-400, #eb8eff)',
					500: 'var(--color-accent-500, #e17aff)',
					600: 'var(--color-accent-600, #d062ff)',
					700: 'var(--color-accent-700, #b84dff)',
					800: 'var(--color-accent-800, #9f3bff)',
					900: 'var(--color-accent-900, #852eff)',
					950: 'var(--color-accent-950, #6b1aff)'
				},
				// Keep existing gray colors for compatibility
				gray: {
					50: 'var(--color-gray-50, #f9f9f9)',
					100: 'var(--color-gray-100, #ececec)',
					200: 'var(--color-gray-200, #e3e3e3)',
					300: 'var(--color-gray-300, #cdcdcd)',
					400: 'var(--color-gray-400, #b4b4b4)',
					500: 'var(--color-gray-500, #9b9b9b)',
					600: 'var(--color-gray-600, #676767)',
					700: 'var(--color-gray-700, #4e4e4e)',
					800: 'var(--color-gray-800, #333)',
					850: 'var(--color-gray-850, #262626)',
					900: 'var(--color-gray-900, #171717)',
					950: 'var(--color-gray-950, #0d0d0d)'
				}
			},
			fontFamily: {
				'sans': ['Inter', 'system-ui', 'sans-serif'],
				'primary': ['Inter', 'system-ui', 'sans-serif'],
				'display': ['Mona Sans', 'Inter', 'system-ui', 'sans-serif'],
				'secondary': ['Archivo', 'Georgia', 'serif'],
			},
			typography: {
				DEFAULT: {
					css: {
						pre: false,
						code: false,
						'pre code': false,
						'code::before': false,
						'code::after': false
					}
				}
			},
			padding: {
				'safe-bottom': 'env(safe-area-inset-bottom)'
			},
			transitionProperty: {
				width: 'width'
			}
		}
	},
	plugins: [typography, containerQueries]
};
