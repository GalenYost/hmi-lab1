<script lang="ts">
    import { fade } from "svelte/transition";
    import type { Snippet } from "svelte";
    import type { TransitionConfig } from "svelte/transition";

    let { 
        onclose,
        animationDuration = 100,
        inTransition = fade,
        inParams = { start: 0.9, duration: animationDuration },
        outTransition = fade,
        outParams = { start: 0.9, duration: animationDuration },
        containerClass = "",
        children,
    }: { 
        onclose?: () => void;
        animationDuration?: number;
        inTransition?: (node: Element, params: any) => TransitionConfig,
        inParams?: any,
        outTransition?: (node: Element, params: any) => TransitionConfig,
        outParams?: any,
        containerClass?: string,
        children?: Snippet;
    } = $props();

    function handleKeydown(event: KeyboardEvent) {
        if (event.key === "Escape") onclose?.();
    }

    function handleBackdropKeydown(event: KeyboardEvent) {
        if (event.key === "Enter" || event.key === " ") onclose?.();
    }
</script>

<svelte:window onkeydown={handleKeydown} />

<div class="fixed inset-0 z-50 {containerClass}">
    <div
        role="button"
        tabindex="0"
        class="absolute inset-0 bg-black/60"
        onclick={onclose ? onclose : () => {}}
        onkeydown={handleBackdropKeydown}
        in:inTransition={inParams}
        out:outTransition={outParams}
    ></div>
    <div role="presentation" class="relative z-10">
        {@render children?.()}
    </div>
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .backdrop {
        @apply fixed inset-0 z-50 flex items-center justify-center;
        @apply bg-black/60;
    }
</style>
