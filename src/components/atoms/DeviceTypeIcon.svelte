<script>
	import { Bot, SquircleDashed } from '@lucide/svelte';
	import SvgIcon from './SvgIcon.svelte';
	import { isDeviceDetected } from '../../utils/deviceDetected.js';

	/**
	 * A device's kind as an icon, the one way every portal draws it: the
	 * platform's logo, a robot for an MCGentic AI user, and an empty dashed
	 * squircle for a device nothing has reported from yet (`isDeviceDetected`):
	 * its system is missing, not unknown.
	 *
	 * @prop {{ device_type?: string, device_info?: string } | null | undefined} device
	 * @prop {string} [size] Tailwind width and height, as `SvgIcon` takes them.
	 * @prop {string} [className]
	 * @prop {string} [title] Names the kind for a pointer hover.
	 * @prop {boolean} [detected] For a host that already decided, such as one that
	 *   rewrote `device_info` for display; otherwise read from `device`.
	 */
	let { device, size = 'w-6 h-6', className = '', title = undefined, detected = undefined } = $props();

	const LOGOS = {
		ios: 'apple-logo',
		android: 'android-logo',
		mac: 'mac-logo',
		chrome: 'chrome-logo',
		windows: 'windows-logo'
	};

	const type = $derived(String(device?.device_type ?? device?.deviceType ?? '').toLowerCase());
	const unknown = $derived(!(detected ?? isDeviceDetected(device)));
</script>

<span class="inline-flex shrink-0 items-center justify-center" {title}>
	{#if unknown}
		<SquircleDashed class="{size} {className}" aria-hidden="true" />
	{:else if type === 'ai'}
		<Bot class="{size} {className}" aria-hidden="true" />
	{:else}
		<SvgIcon name={LOGOS[type] ?? 'squircle-dashed'} {size} {className} />
	{/if}
</span>
