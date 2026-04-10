<script lang="ts">
    import { apiFetch } from "$lib/utils/api";

    import MessagePopup from "$lib/components/MessagePopup.svelte";

    let { data } = $props();

    let orders = $state(data.orders);
    let message = $state("");
    let showMessagePopup = $state(false);

    let sortField = $state<"id" | "book" | "date" | null>(null);
    let sortDir = $state<"asc" | "desc" | null>(null);

    const toggleSort = (field: "id" | "book" | "date") => {
        if (sortField !== field) {
            sortField = field;
            sortDir = "asc";
        } else if (sortDir === "asc") {
            sortDir = "desc";
        } else {
            sortField = null;
            sortDir = null;
        }
    };

    let sortedOrders = $derived.by(() => {
        if (!sortField || !sortDir) return orders;

        return [...orders].sort((a, b) => {
            let valA, valB;

            if (sortField === "id") {
                valA = a.id;
                valB = b.id;
            } else if (sortField === "book") {
                valA = a.book?.name || "";
                valB = b.book?.name || "";
            } else if (sortField === "date") {
                valA = new Date(a.created_at).getTime();
                valB = new Date(b.created_at).getTime();
            }

            if (valA < valB) return sortDir === "asc" ? -1 : 1;
            if (valA > valB) return sortDir === "asc" ? 1 : -1;
            return 0;
        });
    });

    const deleteOrder = async (id: number) => {
        await apiFetch("/api/order", {
            method: "DELETE",
            body: JSON.stringify({
                order_id: id,
            }),
        }).then(async response => {
            const json = await response.json();
            if (response.ok && json.list) {
                orders = json.list;
            } else {
                if (json.message) message = json.message;
            }
        });
    };
</script>

<h1 class="text-3xl text-[var(--color-accent-base)] mb-6">Orders</h1>
<MessagePopup bind:show={showMessagePopup} bind:message={message} />

{#if orders && orders.length > 0}
    <div class="flex flex-col w-full">
        <div class="list-row border-b-2 font-bold pb-2 mb-2 select-none">
            <button class="col-span-1 text-left flex items-center gap-1" onclick={() => toggleSort("id")}>
                ID <span class="text-sm">{sortField === "id" ? (sortDir === "asc" ? "↑" : "↓") : ""}</span>
            </button>
            <button class="col-span-3 text-left flex items-center gap-1" onclick={() => toggleSort("book")}>
                Book <span class="text-sm">{sortField === "book" ? (sortDir === "asc" ? "↑" : "↓") : ""}</span>
            </button>
            <button class="col-span-2 text-left flex items-center gap-1" onclick={() => toggleSort("date")}>
                Date <span class="text-sm">{sortField === "date" ? (sortDir === "asc" ? "↑" : "↓") : ""}</span>
            </button>
            <div class="col-span-1"></div>
        </div>
        {#each sortedOrders as order (order.id)}
            <div class="list-row py-2 border-b border-[var(--color-bg-panel-dark)]">
                <div class="col-span-1">#{order.id}</div>
                <div class="col-span-3">{order.book?.name || 'Unknown Book'}</div>
                <div class="col-span-2">{new Date(order.created_at).toLocaleString()}</div>
                <button
                    class="col-span-1 flex justify-end text-red-500 hover:text-red-700 font-bold"
                    onclick={() => deleteOrder(order.id)}
                    aria-label="delete"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M18 6 6 18" />
                        <path d="m6 6 12 12" />
                    </svg>
                </button>
            </div>
        {/each}
    </div>
{:else}
    <span class="mt-10 pt-10 italic text-xl">Empty</span>
    <br>
    <a href="/" class="underline text-lg text-[var(--color-text-primary)]">Order your first book</a>
{/if}

<style lang="postcss">
    @reference "tailwindcss";

    .list-row {
        @apply grid grid-cols-7 gap-4 w-full items-center;
    }
</style>
