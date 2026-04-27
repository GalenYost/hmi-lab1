<script lang="ts">
    import "@fontsource/aref-ruqaa-ink";

    let { data } = $props();
</script>

<div class="glossary-container font-['aref-ruqaa-ink']">
    <table class="glossary-table">
        <thead>
            <tr>
                <th class="term-col">Термін</th>
                <th class="def-col">Визначення</th>
            </tr>
        </thead>
        <tbody>
            {#each data.glossary as item}
                <tr class="glossary-row">
                    <td class="glossary-term">{item.term}</td>
                    <td class="glossary-def">{item.definition}</td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<style lang="postcss">
    @reference "tailwindcss";

    .glossary-container {
        @apply w-full h-full overflow-x-auto;
        @apply px-10 mt-10;
    }

    .glossary-table {
        @apply w-full text-left border-collapse;
    }

    .term-col, .def-col {
        @apply border-gray-300 px-4 py-2 font-bold;
        @apply border;
    }

    .glossary-row {
        @apply border-gray-200 hover:bg-gray-50;
        @apply border-b border-l border-r;
    }

    .glossary-term {
        @apply px-4 py-3 font-semibold whitespace-nowrap align-top;
        @apply border-gray-200 border-r;
    }

    .glossary-def {
        @apply px-4 py-3 align-top;
        @apply border-gray-200 border-l;
    }
</style>
