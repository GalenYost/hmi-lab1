<script lang="ts">
    import BookPreview from "$lib/components/BookPreview.svelte";
    import MessagePopup from "$lib/components/MessagePopup.svelte";

    import { apiFetch } from "$lib/utils/api";
    import { goto } from "$app/navigation";
    import { invalidateAll } from "$app/navigation";

    let { data } = $props();

    let specialMark = $derived.by(() => {
        if (data.book.preorder_available_since) {
            return "Pre-order";
        } else if (
            !data.book.preorder_available_since &&
            data.book.release_date &&
            (data.book.release_date.getTime() + (7*24*60*60*1000)) > Date.now()
        ) {
            return "New";
        }
    });
    let id = $derived(data.book.id);

    let showMessagePopup = $state(false);
    let isSubmitting = $state(false);
    let message = $state<string>("");

    const placeOrder = async () => {
        isSubmitting = true;

        const response = await apiFetch("/api/order", {
            method: "POST",
            body: JSON.stringify({
                book_id: id,
            })
        });
        if (!response) {
            message = "Internal Error";
            showMessagePopup = true;
            return;
        }

        const json = await response.json();
        if (json && json.message) message = json.message;
        showMessagePopup = true;

        await invalidateAll();
    }
</script>

<MessagePopup bind:show={showMessagePopup} bind:message={message} />
<div class="content flex flex-col md:flex-row gap-8 md:gap-12 p-6 md:p-12 xl:gap-20 font-['aref-ruqaa-ink']">
    <div class="flex flex-col items-center w-full max-w-72 md:max-w-82 shrink-0 mx-auto md:mx-0">
        <BookPreview
            id={id.toString()}
            previewSrc={data.book.preview_link ? data.book.preview_link : undefined}
            specialMark={specialMark}
            specialMarkClass="mt-2 min-w-15 min-h-6 !text-lg"
        />
        <div class="w-full mt-6 mb-4 flex flex-col items-center text-center">
            <span class="text-3xl font-bold">{data.book.cost}₴</span>
            {#if data.book.amount_available > 0}
                <span class="text-sm font-medium text-green-500 mt-1">{data.book.amount_available} in stock</span>
            {:else}
                <span class="text-sm font-medium text-red-500 mt-1">Out of stock</span>
            {/if}
        </div>
        {#if data.user}
            <div class="flex flex-col gap-3 w-full">
                <button class="btn-primary" onclick={placeOrder}>
                    {data.book.preorder_available_since ? "Pre-order" : "Buy"}
                </button>
                <button
                    class="btn-secondary disabled:pointer-events-none"
                    disabled={data.book.file_path ? false : true}
                    onclick={() => goto(`/read/${id}`)}
                >
                    {data.book.file_path ? "Read" : "Unavailable for reading online"}
                </button>
            </div>
        {/if}
    </div>
    <div class="flex-1 w-full flex flex-col pt-2 md:pt-4">
        <div class="flex flex-wrap items-center gap-3 mb-4">
            <span class="px-3 py-1 rounded-full bg-[var(--color-bg-panel-dark)] text-xs font-bold uppercase tracking-widest text-[var(--color-text-inverse)]">
                {data.book.category}
            </span>
            <span class="ml-5 text-sm opacity-70 font-medium">
                Published:
                {#if data.book.publish_date}
                    {new Date(data.book.publish_date).toLocaleDateString()}
                {:else}
                    <span class="italic">Unknown</span>
                {/if}
            </span>
        </div>
        <h1 class="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight mb-2">
            {data.book.name}
        </h1>
        <h2 class="text-xl md:text-2xl opacity-75 font-medium mb-8">
            by {data.book.author}
        </h2>
        <div class="separator w-16 h-1 bg-[var(--color-accent-base)] !opacity-100 mb-8"></div>
        <div class="text-lg opacity-80 leading-relaxed">
            {#if data.book.description}
                <p>{data.book.description}</p>
            {:else}
                <p class="italic">No description available for this book.</p>
            {/if}
        </div>
    </div>
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .content {
        @apply w-full min-h-screen mx-auto;
    }

    .btn-primary {
        @apply w-full py-2.5 px-4 rounded-md font-medium transition-colors duration-150;
        @apply bg-[var(--color-accent-light)] hover:bg-[var(--color-accent-base)];
        @apply border-2 border-transparent;
    }

    .btn-secondary {
        @apply w-full py-2.5 px-4 rounded-md font-medium transition-colors duration-150;
        @apply bg-transparent enabled:hover:bg-[var(--color-bg-panel-dark)] enabled:hover:text-[var(--color-text-inverse)];
        @apply border-2 border-[var(--color-bg-panel-dark)];
        @apply disabled:pointer-events-none disabled:bg-[var(--color-accent-muted)];
        @apply disabled:text-[var(--color-text-inverse)];
    }
</style>
