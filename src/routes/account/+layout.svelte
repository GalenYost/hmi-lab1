<script lang="ts">
    import UserIcon from "$lib/components/icons/User.svelte";
    import { page } from "$app/state";

    let { children } = $props();

    const matchUrl = (link: string) => { return link === page.url.pathname; }
</script>

<div class="content">
    <div class="navigation pb-4">
        <div class="account_btn mt-4 text-[var(--color-text-primary)]" id="account" aria-label="account">
            <UserIcon id="user-account-icon" width="80" height="80" />
        </div>
        <div class="flex flex-col mt-16 w-full">
            <a class="link-item {matchUrl('/account') ? 'link-item-selected' : ''}" href="/account">Account</a>
            <a class="link-item {matchUrl('/account/published/books') ? 'link-item-selected' : ''}" href="/account/published/books">Published Books</a>
            <a class="link-item {matchUrl('/account/privacy') ? 'link-item-selected' : ''}" href="/account/privacy">Privacy & Security</a>
            <a class="link-item {matchUrl('/account/history/books') ? 'link-item-selected' : ''}" href="/account/history/books">Books History</a>
            <a class="link-item {matchUrl('/account/orders') ? 'link-item-selected' : ''}" href="/account/orders">Orders</a>
            <a class="link-item {matchUrl('/account/sessions') ? 'link-item-selected' : ''}" href="/account/sessions">Sessions</a>
        </div>
    </div>
    <div class="p-5 sm:ml-5 sm:mr-5 my-5 w-full">
        {@render children()}
    </div>
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .content {
        @apply flex flex-col sm:flex-row w-full;
        height: calc(100vh - var(--header-height));
    }

    @media (min-width: 640px) {
        .content {
            height: calc(100vh - var(--header-height-sm) - 40px);
        }
    }

    .navigation {
        @apply mx-auto sm:ml-5 sm:mr-0 my-5 w-[85%] sm:w-72;
        @apply shrink-0 flex flex-col gap-2 items-center;
        @apply bg-[var(--color-bg-panel-dark)] text-[var(--color-text-inverse)];
        @apply rounded-md;
    }

    .link-item {
        @apply w-full h-14 text-2xl;
        @apply flex items-center justify-center;
        @apply hover:bg-[var(--color-select-dark)];
    }

    .link-item-selected {
        @apply bg-[var(--color-select-dark)];
    }
</style>
