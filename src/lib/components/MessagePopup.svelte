<script lang="ts">
    import Popup from "$lib/components/Popup.svelte";
    import Backdrop from "$lib/components/Backdrop.svelte";

    import { scale } from "svelte/transition";

    let {
        show = $bindable(false),
        message = $bindable(""),
    }: {
        show: boolean,
        message: string,
    } = $props();
</script>

{#if show}
    <Backdrop
        onclose={() => show = false}
        containerClass="flex items-center justify-center"
    >
        <Popup
            componentClass="dialog flex flex-col items-center justify-center gap-6"
            animationDuration={100}
            inTransition={scale}
            outTransition={scale}
            inParams={{ start: 0.7, duration: 100 }}
            outParams={{ start: 0.7, duration: 100 }}
            onclose={() => show = false}
            ignoreItemsClick={[]}
        >
            <span class="mb-2 text-lg text-wrap">{message}</span>
            <button class="confirm-button" onclick={() => show = false}>Confirm</button>
        </Popup>
    </Backdrop>
{/if}

<style lang="postcss">
    @reference "tailwindcss";

    .confirm-button {
        @apply bg-[var(--color-accent-light)] text-[var(--color-text-primary)];
        @apply rounded-md duration-80;
        @apply hover:bg-[var(--color-accent-base)];
        @apply w-[60%] h-8;
    }
</style>
