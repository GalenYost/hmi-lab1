<script lang="ts">
	import "./layout.css";
	import favicon from "$lib/assets/favicon.svg";
    import "@fontsource-variable/arimo";

    import { goto } from "$app/navigation";
    import { page } from "$app/state";

    import Header from "$lib/components/Header.svelte";
    import LoginForm from "$lib/components/LoginForm.svelte";
    import RegisterForm from "$lib/components/RegisterForm.svelte";

	let { children, data } = $props();

    let showLoginDialog = $state(false);
    let showRegisterDialog = $state(false);

    const openLoginForm = () => {
        showRegisterDialog = false;
        showLoginDialog = true;
    }
    const openRegisterForm = () => {
        showLoginDialog = false;
        showRegisterDialog = true;
    }

    const handleSearch = (e: Event) => {
        const target = e.target as HTMLInputElement;
        const url = new URL(page.url);

        if (target.value) {
            url.searchParams.set("q", target.value);
        } else {
            url.searchParams.delete("q");
        }

        goto(url, { replaceState: true, keepFocus: true });
    }
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<Header
    username={data.user ? data.user.username : undefined}
    openLoginForm={openLoginForm}
    openRegisterForm={openRegisterForm}
>
    <input
        type="text"
        placeholder="Search titles"
        value={page.url.searchParams.get("q") || ""}
        oninput={handleSearch}
        class="search"
    />
</Header>
<LoginForm bind:show={showLoginDialog} openRegisterForm={() => {
    showLoginDialog = false;
    showRegisterDialog = true;
}} />
<RegisterForm bind:show={showRegisterDialog} openLoginForm={() => {
    showRegisterDialog = false;
    showLoginDialog = true;
}} />
{@render children()}

<style lang="postcss">
    @reference "tailwindcss";

    .search {
        @apply bg-[var(--color-bg-panel)] rounded-md;
        @apply px-4 py-1 text-base w-full;
        @apply md:max-w-3xl md:justify-self-center;
        @apply text-[var(--color-text-inverse)]/80;
        @apply shadow-[0_0_8px_rgba(0,0,0,0.3),0_4px_4px_rgba(0,0,0,0.8)] border border-black/20;
        @apply outline-none;
        @apply font-["arimo"];
        @apply col-span-2 md:col-span-1 order-3 md:order-none;
    }
</style>
