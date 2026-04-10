<script lang="ts">
    import { page } from "$app/state";

    import BookContainer from "$lib/components/BookContainer.svelte";

    let { data } = $props();
    let { newReleases, preOrders, normalBooks } = data;

    let query = $derived(page.url.searchParams.get("q")?.toLowerCase() || "");

    let filteredReleases = $derived(newReleases.filter((b: any) => b.name.toLowerCase().includes(query)));
    let filteredPreOrders = $derived(preOrders.filter((b: any) => b.name.toLowerCase().includes(query)));
    let filteredNormal = $derived(normalBooks.filter((b: any) => b.name.toLowerCase().includes(query)));
</script>

<div class="flex flex-col w-screen h-fit pb-10">
    {#if filteredReleases.length > 0}
        <BookContainer
            content={filteredReleases}
            label="New Releases"
            labelLink="/releases"
            specialMark="New"
            isCarousel={true}
        />
    {/if}
    {#if filteredPreOrders.length > 0}
        <BookContainer
            content={filteredPreOrders}
            label="Pre-order Now"
            labelLink="/preorder"
            specialMark="Pre-Order"
            isCarousel={true}
        />
    {/if}
    {#if filteredNormal.length > 0}
        <BookContainer
            content={filteredNormal}
            label="Explore Catalog"
        />
    {/if}
</div>
