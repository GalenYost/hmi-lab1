<script lang="ts">
    import { slide } from "svelte/transition";
    import type { Snippet } from "svelte";

    import Popup from "$lib/components/Popup.svelte";
    import Backdrop from "$lib/components/Backdrop.svelte";
    import BookIcon from "$lib/components/icons/Book.svelte";
    import XButton from "$lib/components/icons/XButton.svelte";

    import "@fontsource/aref-ruqaa-ink";

    let {
        show = $bindable(false),
        children,
    }: {
        show: boolean;
        children?: Snippet,
    } = $props();
</script>

{#if show}
    <Backdrop onclose={() => show = false}>
        <Popup
            onclose={() => show = false}
            componentClass="sidebar items-center justify-start relative"
            animationDuration={100}
            inTransition={slide}
            outTransition={slide}
            inParams={{ delay: 0.0, duration: 100, axis: "x" }}
            outParams={{ delay: 0.0, duration: 100, axis: "x" }}
            ignoreItemsClick={[]}
        >
            <XButton
                class="absolute mt-5 mr-10 self-end sm:hidden text-[var(--color-text-inverse)]"
                width="40"
                height="40"
                onclick={() => show = false}
            />
            <div role="banner" class="w-fit h-[200px] flex flex-col items-center justify-center">
                <BookIcon width="90%" height="200" />
                <h1 class="text-3xl font-['aref-ruqaa-ink'] text-[var(--color-text-inverse)] select-none">
                    HMI Library
                </h1>
            </div>
            {@render children?.()}
        </Popup>
    </Backdrop>
{/if}
