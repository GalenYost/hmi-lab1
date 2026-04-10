<script lang="ts">
    import type { TransitionConfig } from "svelte/transition";
    import type { Snippet } from "svelte";
    import type { IgnoreItem } from "$lib/utils/handlers";

    import { clickOutside } from "$lib/utils/handlers";

    let {
        componentClass,
        onclose,
        animationDuration = 100,
        inTransition,
        inParams = { start: 0.0, duration: animationDuration },
        outTransition,
        outParams = { start: 0.0, duration: animationDuration },
        ignoreItemsClick,
        children,
    }: {
        componentClass: string;
        onclose: () => void;
        animationDuration?: number;
        inTransition: (node: Element, params: any) => TransitionConfig,
        inParams?: any,
        outTransition: (node: Element, params: any) => TransitionConfig,
        outParams?: any,
        ignoreItemsClick: IgnoreItem[];
        children?: Snippet;
    } = $props();
</script>

<div
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    class={componentClass}
    in:inTransition={inParams}
    out:outTransition={outParams}
    use:clickOutside={{ handler: onclose, ignore: ignoreItemsClick }}
>
    {@render children?.()}
</div>










