<script lang="ts">
	import Tooltip from '$lib/components/common/Tooltip.svelte';
	import Plus from '$lib/components/icons/Plus.svelte';
	import { WEBUI_BASE_URL } from '$lib/constants';

	let selected = '';
</script>

<div class="min-w-[4.5rem] bg-gradient-to-b from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 flex gap-2.5 flex-col pt-8 border-r border-primary-200 dark:border-primary-800">
	<div class="flex justify-center relative">
		{#if selected === 'home'}
			<div class="absolute top-0 left-0 flex h-full">
				<div class="my-auto rounded-r-lg w-1 h-8 bg-primary-600 dark:bg-primary-400"></div>
			</div>
		{/if}

		<Tooltip content="Dialogica Home" placement="right">
			<button
				class=" cursor-pointer {selected === 'home' ? 'rounded-2xl bg-primary-100 dark:bg-primary-900' : 'rounded-full hover:bg-gray-100 dark:hover:bg-gray-800'} transition-all duration-200 p-2"
				on:click={() => {
					selected = 'home';

					if (window.electronAPI) {
						window.electronAPI.load('home');
					}
				}}
			>
				<img
					src="{WEBUI_BASE_URL}/static/splash.png"
					class="size-11 dark:invert p-0.5"
					alt="Dialogica"
					draggable="false"
				/>
			</button>
		</Tooltip>
	</div>

	<div class=" -mt-1 border-[1.5px] border-primary-200 dark:border-primary-800 mx-4"></div>

	<div class="flex justify-center relative group">
		{#if selected === ''}
			<div class="absolute top-0 left-0 flex h-full">
				<div class="my-auto rounded-r-lg w-1 h-8 bg-primary-600 dark:bg-primary-400"></div>
			</div>
		{/if}
		<button
			class=" cursor-pointer bg-transparent hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full p-2 transition-all duration-200"
			on:click={() => {
				selected = '';
			}}
		>
			<img
				src="{WEBUI_BASE_URL}/static/favicon.png"
				class="size-10 {selected === '' ? 'rounded-2xl' : 'rounded-full'}"
				alt="Dialogica"
				draggable="false"
			/>
		</button>
	</div>

	<!-- <div class="flex justify-center relative group text-gray-400">
		<button class=" cursor-pointer p-2" on:click={() => {}}>
			<Plus className="size-4" strokeWidth="2" />
		</button>
	</div> -->
</div>
