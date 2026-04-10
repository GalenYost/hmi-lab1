<script lang="ts">
    import type { Component } from "svelte";

    let {
        link,
        text,
        icon: Icon,
        componentClass = "",
        textClass = "",
        onclick,
    }: {
        link?: string,
        text: string,
        icon: Component<{ width?: string | number; height?: string | number; }>,
        componentClass?: string,
        textClass?: string,
        onclick?: (event: MouseEvent) => void,
    } = $props();
</script>

{#if link}
    <a href={link} class={componentClass} {onclick}>
        <span class="icon-container">
            <Icon width="65%" height="100%" />
        </span>
        <span class={textClass ? textClass : "link-text"}>{text}</span>
    </a>
{:else}
    <button {onclick} class={componentClass}>
        <span class="icon-container">
            <Icon width="65%" height="100%" />
        </span>
        <span class={textClass ? textClass : "link-text"}>{text}</span>
    </button>
{/if}

<style lang="postcss">
    @reference "tailwindcss";

    .icon-container {
        @apply flex w-full h-full shrink-0;
        @apply items-center justify-end col-span-1;
    }

    .link-text {
        @apply w-full h-full;
        @apply flex items-center justify-start col-span-2;
    }
</style>
