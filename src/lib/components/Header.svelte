<script lang="ts">
    import type { Snippet } from "svelte";
	import { page } from "$app/state";
    import { afterNavigate } from "$app/navigation";

    import Sidebar from "$lib/components/Sidebar.svelte";
    import LinkWithIcon from "$lib/components/LinkWithIcon.svelte";
    import AccountPopup from "$lib/components/AccountPopup.svelte";

    import UserIcon from "$lib/components/icons/User.svelte";
    import HamburgerIcon from "$lib/components/icons/Hamburger.svelte";
    import CatalogIcon from "$lib/components/icons/Catalog.svelte";
    import AboutIcon from "$lib/components/icons/About.svelte";
    import ContactsIcon from "$lib/components/icons/Contacts.svelte";

    import "@fontsource/aref-ruqaa-ink";

    let {
        children,
        username,
        openLoginForm,
        openRegisterForm,
    }: {
        children?: Snippet;
        username?: String;
        openLoginForm: () => void;
        openRegisterForm: () => void;
    } = $props();

    let showSidebar = $state(false);
    let showAccountDropdown = $state(false);

    afterNavigate(() => {
        showSidebar = false;
    });

    const matchUrl = (link: string) => { return link === page.url.pathname; }
    const accountDropdownToggle = () => {
        showAccountDropdown = showAccountDropdown ? false : true;
    }
</script>

<div class="header font-['aref-ruqaa-ink']">
    <button class="hamburger" aria-label="sidebar" onclick={() => showSidebar = true}>
        <HamburgerIcon width="40" height="40" color="var(--color-text-inverse)" />
    </button>
    <Sidebar bind:show={showSidebar}>
        <div role="main" class="flex flex-col justify-self-center w-full h-24 mt-28">
            <LinkWithIcon
                link="/"
                text="Каталог"
                icon={CatalogIcon}
                componentClass="link link-with-icon text-2xl gap-8 {matchUrl("/") ? "sidebar-item-selected" : ""}"
            />
            <LinkWithIcon
                link="/glossary"
                text="Глосарій"
                icon={AboutIcon}
                componentClass="link link-with-icon text-2xl gap-8 {matchUrl("/glossary") ? "sidebar-item-selected" : ""}"
            />
            <LinkWithIcon
                link="/docs/index.html"
                text="Довідка"
                icon={ContactsIcon}
                componentClass="link link-with-icon text-2xl gap-8 {matchUrl("/docs") ? "sidebar-item-selected" : ""}"
            />
        </div>
    </Sidebar>
    {@render children?.()}
    <div class="actions">
        <label for="account" class="username-label">{username ? username : ""}</label>
        <div class="relative inline-block select-none">
            {#if username}
                <button onclick={accountDropdownToggle} class="account_btn" id="account" aria-label="account">
                    <UserIcon id="user-account-icon" width="40" height="40" />
                </button>
                <AccountPopup
                    bind:show={showAccountDropdown}
                    ignoreItemsClick={[
                        ".username-label",
                        ".account_btn",
                        "#user-account-icon",
                    ]}
                />
            {:else}
                <div class="relative flex gap-2 sm:block">
                    <button onclick={openLoginForm} class="action-button bg-blue-500 hover:bg-blue-700 mr-1 w-20 sm:w-22">Вхід</button>
                    <button onclick={openRegisterForm} class="action-button w-22 sm:w-26 text-[var(--color-text-inverse)] hover:bg-gray-600">Реєстрація</button>
                </div>
            {/if}
        </div>
    </div>
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .header {
        @apply grid grid-cols-2 md:grid-cols-[auto_1fr_auto];
        @apply gap-2 px-4 py-2 items-center;
        @apply bg-[var(--color-bg-panel-dark)];
        @apply max-h-[--var(--header-height)] sm:max-h-[--var(--header-height-sm)];
    }

    .hamburger {
        @apply w-fit h-fit cursor-pointer relative z-10;
        @apply flex items-center justify-center;
        @apply justify-self-start order-1 md:order-none;
    }

    .actions {
        @apply flex items-center gap-4;
        @apply justify-self-end order-2 md:order-none;
    }

    .username-label {
        @apply text-[var(--color-text-inverse)] font-medium;
    }

    .action-button {
        @apply select-none outline-none rounded-sm;
        @apply h-9 text-xl duration-70;
    }
</style>
