<script lang="ts">
    import type { Book } from "@prisma/client";
    import BookPreview from "$lib/components/BookPreview.svelte";

    let {
        content,
        label,
        labelLink,
        specialMark,
        isCarousel = false
    }: {
        content: Book[],
        label: string,
        labelLink?: string,
        specialMark?: string,
        isCarousel?: boolean
    } = $props();
</script>

<div class="section-container">
    <div class="grid grid-flow-col gap-1 w-full self-start">
        <span class="row-label self-center justify-self-start">{label}</span>
        {#if labelLink}
            <a href={labelLink} class="row-label text-lg hover:underline self-center justify-self-end">
                &gt;
            </a>
        {/if}
    </div>

    {#if isCarousel}
        <div class="books-carousel">
            {#each content as book}
                <div class="w-[10.5rem] shrink-0 snap-start">
                        <BookPreview
                            id={book.id.toString()}
                            previewSrc={book.preview_link}
                            specialMark={specialMark}
                        />
                </div>
            {/each}
        </div>
    {:else}
        <div class="books-grid">
            {#each content as book}
                <BookPreview
                    id={book.id.toString()}
                    previewSrc={book.preview_link}
                    specialMark={specialMark}
                />
            {/each}
        </div>
    {/if}
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .section-container {
        @apply w-full flex flex-col px-10 pt-8;
    }

    .books-grid {
        @apply w-full mt-5;
        @apply grid gap-6 md:gap-8;
        @apply grid-cols-[repeat(auto-fill,minmax(10.5rem,1fr))];
    }

    .books-carousel {
        @apply w-full mt-5 pb-4;
        @apply flex gap-6 overflow-x-auto snap-x snap-mandatory;
        scrollbar-width: none;
    }
    .books-carousel::-webkit-scrollbar {
        display: none;
    }

    .row-label {
        @apply text-2xl text-[var(--color-accent-base)];
        @apply font-['aref-ruqaa-ink'];
    }
</style>
