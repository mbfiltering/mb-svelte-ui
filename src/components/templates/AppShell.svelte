<script>
	import { ArrowRight, ChevronDown } from '@lucide/svelte';
	import SvgIcon from '../atoms/SvgIcon.svelte';
	import Avatar from '../atoms/Avatar.svelte';
	import NavDropdown from '../atoms/NavDropdown.svelte';
	import HeaderNav from '../molecules/HeaderNav.svelte';

	/**
	 * AppShell - Full page layout template.
	 *
	 * The header answers "who am I signed in as", the footer answers "what is
	 * this product" — deliberately two places, because the header used to carry
	 * whichever of the two an app happened to pass and the portals drifted apart
	 * over it.
	 *
	 * Includes:
	 * - Sticky header: brand link, app content, nav, account chip (avatar + name)
	 * - Optional loading progress bar
	 * - Main content area
	 * - Faded brand footer with the product name, version and an optional action
	 */
	let {
		// Account chip (header, end side): a menu of `accountItems` (NavItem[]), else a link to `userHref`
		userName = '',
		accountItems = [],
		// Other accounts to switch to, atop that menu: `[{ label, detail, href, owner, technician }]` (see Avatar)
		accountSwitch = [],
		userHref = '/dashboard',
		// Crown on the avatar: the signed-in person owns this account; wrench: a technician account
		userOwner = false,
		userTechnician = false,
		homeLabel = 'Home',

		// Nav (header, end side) — see HeaderNav for the NavItem shape
		navItems = [],
		menuLabel = 'Menu',
		navLabel = 'Main navigation',

		// The skip link: the first thing in the tab order, so a keyboard user can
		// jump the header (account chip, app search, the whole nav row) that
		// precedes <main> on every page.
		skipToContentLabel = 'Skip to main content',

		// Brand: header start (when `brandHref` is set) and footer
		brandHref = '',
		brandLabel = 'MB Smart',
		productName = '',
		brandIcon = 'mbsmart-logo',
		versionString = '',
		// Faded text button after the name, e.g. `{ label: 'Request a feature', onclick }`
		footerAction = undefined,

		// Loading bar props
		loadingProgress = 0,
		isFullyLoaded = true,
		loadingLabel = 'Loading page',

		// Styling
		className = '',

		// Content snippets
		headerContent = undefined,
		children = undefined
	} = $props();
</script>

{#snippet chip()}
	<Avatar
		owner={userOwner}
		technician={userTechnician}
		className="transition-colors group-hover:bg-azure-200 group-hover:text-azure-900 dark:group-hover:bg-azure-800 dark:group-hover:text-azure-100"
	/>
	{#if userName}
		<!-- leading-normal, not leading-none: `truncate` clips overflow, and a
		     1em line box cuts the descenders off a name like "Greg". -->
		<span
			class="min-w-0 truncate text-sm leading-normal font-semibold text-azure-700 transition-colors group-hover:text-azure-900 lg:text-base dark:text-azure-500 dark:group-hover:text-azure-100"
		>
			{userName}
		</span>
	{/if}
{/snippet}

{#snippet accountList()}
	<!-- Styled as the account chip; indented, with an arrow on hover pointing at the one you go into.
	     Spaced so a crown clears the row above. -->
	<ul class="mb-3 space-y-4 ps-6 pt-2">
		{#each accountSwitch as account (account.href)}
			<li>
				<a href={account.href} class="g2 group relative flex items-center gap-2 rounded-lg">
					<ArrowRight
						size={16}
						class="absolute -start-5 top-1/2 -translate-y-1/2 text-azure-700 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 rtl:-scale-x-100 dark:text-azure-500"
						aria-hidden="true"
					/>
					<Avatar
						owner={account.owner}
						technician={account.technician}
						className="transition-colors group-hover:bg-azure-200 group-hover:text-azure-900 dark:group-hover:bg-azure-800 dark:group-hover:text-azure-100"
					/>
					<span class="min-w-0 flex-1">
						<span
							class="block truncate text-sm leading-normal font-semibold text-azure-700 transition-colors group-hover:text-azure-900 dark:text-azure-500 dark:group-hover:text-azure-100"
							>{account.label}</span
						>
						{#if account.detail}
							<span class="block truncate text-xs text-gray-600 dark:text-gray-300">{account.detail}</span>
						{/if}
					</span>
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<!-- `--mb-header-h` is the sticky header's own height, published so that
     anything pinning itself underneath the header can read it instead of
     guessing. `PageHeader` is the one consumer today. Keep it in step with the
     `h-14` below: 14 * 4px = 56px. -->
<div
	class="flex min-h-screen flex-col bg-neutral-100 dark:bg-zinc-750 {className}"
	style="--mb-header-h: 56px"
>
	<!-- Skip link: off-screen until focused, then a normal-looking button pinned
	     over the header. `sr-only focus:not-sr-only` is the whole trick — it stays
	     in the tab order (unlike `hidden`) while taking no visual space. -->
	<a
		href="#main"
		class="g2 sr-only rounded-lg bg-white px-4 py-2 text-sm font-medium text-azure-700 shadow-lg focus:not-sr-only focus:absolute focus:top-2 focus:z-50 focus:ltr:left-2 focus:rtl:right-2 dark:bg-zinc-800 dark:text-azure-200"
	>
		{skipToContentLabel}
	</a>

	<!-- Sticky Header -->
	<header class="sticky top-0 z-20 h-14 bg-white px-4 py-2 shadow-lg dark:bg-zinc-800">
		<div class="flex items-center gap-2 sm:gap-4">
			{#if brandHref}
				<a
					href={brandHref}
					class="flex shrink-0 items-center gap-2 text-azure-700 transition-colors hover:text-azure-900 dark:text-azure-500 dark:hover:text-azure-100"
					aria-label={brandLabel}
				>
					<SvgIcon name={brandIcon} size="w-7 h-7" />
					<span class="hidden text-base font-bold sm:inline">{brandLabel}</span>
				</a>
			{/if}

			<!-- App content (search and the like), then the nav. Never shrinks, so a
			     long name truncates instead of pushing these off the bar. -->
			<div class="flex shrink-0 grow items-center justify-end gap-2 sm:gap-4">
				{#if headerContent}
					{@render headerContent()}
				{/if}
				<nav aria-label={navLabel}>
					<HeaderNav items={navItems} {menuLabel} />
				</nav>
			</div>

			<!-- Account chip: who is signed in, opening the account menu -->
			<div class="min-w-0">
				{#if accountItems.length}
					<NavDropdown
						config={accountItems}
						title={homeLabel}
						className="group flex max-w-full items-center gap-2 rounded-lg"
						dropdownClassName="max-w-[calc(100vw-2rem)]"
						panelTop={accountSwitch.length ? accountList : undefined}
					>
						{#snippet trigger(isOpen)}
							{@render chip()}
							<ChevronDown
								size={16}
								strokeWidth={2}
								class="shrink-0 text-azure-700 transition-transform dark:text-azure-500 {isOpen
									? 'rotate-180'
									: ''}"
							/>
						{/snippet}
					</NavDropdown>
				{:else}
					<a
						href={userHref}
						class="group flex items-center gap-2.5"
						aria-label={homeLabel}
						data-sveltekit-reload
					>
						{@render chip()}
					</a>
				{/if}
			</div>
		</div>
	</header>

	<!-- Loading Progress Bar. Once loaded it is not just invisible but gone from
	     the a11y tree, so assistive tech is not left with a stale 100% bar. -->
	<div class="sticky top-14 left-0 z-20 w-full">
		<div
			role="progressbar"
			aria-label={loadingLabel}
			aria-valuenow={Math.round(loadingProgress)}
			aria-valuemin="0"
			aria-valuemax="100"
			aria-hidden={isFullyLoaded ? 'true' : undefined}
			class="absolute h-1 bg-azure-500 transition-all duration-300 ease-out {isFullyLoaded
				? 'opacity-0'
				: 'opacity-100'}"
			style="width: {loadingProgress}%"
		></div>
	</div>

	<!-- Main Content Area. `tabindex="-1"` is what lets the skip link actually
	     move focus here — without it the browser scrolls but focus stays put. -->
	<main id="main" tabindex="-1" class="flex-1 focus:outline-none">
		{#if children}
			{@render children()}
		{/if}
	</main>

	<!-- Brand Footer: faded, in-flow, the way a copyright line sits -->
	{#if productName}
		<footer
			class="flex select-none items-center justify-center gap-2 px-4 py-6 text-gray-900/40 dark:text-gray-50/35"
		>
			<SvgIcon name={brandIcon} size="w-4 h-4" className="shrink-0" />
			<p class="text-xs font-medium">
				{productName}{versionString ? ` · ${versionString}` : ''}
				{#if footerAction}
					·
					<button
						type="button"
						onclick={footerAction.onclick}
						class="cursor-pointer text-xs underline-offset-2 transition-colors hover:text-gray-900/70 hover:underline dark:hover:text-gray-50/70"
					>
						{footerAction.label}
					</button>
				{/if}
			</p>
		</footer>
	{/if}
</div>
