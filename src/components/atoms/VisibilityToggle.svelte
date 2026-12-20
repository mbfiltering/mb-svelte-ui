<script>
	import { Eye, EyeOff } from '@lucide/svelte';
	import CircleButton from './CircleButton.svelte';

	/**
	 * Visibility toggle component
	 * Shows/hides sensitive content with an eye icon button
	 */
	let { visible = $bindable(false), labelShow = 'Show', labelHide = 'Hide' } = $props();

	function toggle() {
		visible = !visible;
	}
</script>

<CircleButton
	onclick={toggle}
	icon={visible ? EyeOff : Eye}
	iconSize={14}
	size="sm"
	color="ghost2"
	title={visible ? labelHide : labelShow}
	className="[&>svg]:stroke-2"
/>
