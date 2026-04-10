<script lang="ts">
    import { goto } from "$app/navigation";

    let {
        id,
        previewSrc,
        specialMark,
        componentClass,
        specialMarkClass,
    }: {
        id: string,
        previewSrc?: string,
        specialMark?: string,
        componentClass?: string,
        specialMarkClass?: string,
    } = $props();
</script>

<div class="book {componentClass}" id={id} role="presentation" onclick={() => goto(`/book/${id}`)}>
    {#if previewSrc}
        <img class="object-cover w-full h-full" src={previewSrc} alt="" />
    {/if}
    {#if specialMark}
        <span class="special-mark {specialMarkClass}">{specialMark}</span>
    {/if}
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .book {
        @apply w-full aspect-[2/3];
        @apply rounded-md overflow-hidden;
        @apply relative block;
        @apply bg-[var(--color-bg-fallback)];
        @apply cursor-pointer;
    }

    .special-mark {
        @apply absolute text-[var(--color-text-inverse)];
        @apply bg-[var(--color-accent-base)];
        @apply text-[14px] flex items-center justify-center;
        @apply w-fit px-2 h-5;
        @apply top-3 right-0;
        border-radius: 50px 0px 0px 50px;
    }
</style>
