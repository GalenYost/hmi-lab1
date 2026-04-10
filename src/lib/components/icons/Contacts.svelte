<script lang="ts">
    import type { SVGAttributes } from "svelte/elements";
    let props: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg {...props} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
    <rect x="5" y="3" width="14" height="18" rx="1.5" />

    <path d="M19 6h2v3h-2" />
    <path d="M19 11h2v3h-2" />
    <path d="M19 16h2v3h-2" />

    <path d="M3 6h3" />
    <path d="M3 10h3" />
    <path d="M3 14h3" />
    <path d="M3 18h3" />

    <circle cx="12" cy="10" r="2" />
    <path d="M9 17c0-1.5 1.5-2.5 3-2.5s3 1 3 2.5" />
</svg>
