<script lang="ts">
    let {
        width,
        height,
    }: {
        width: string,
        height: string,
    } = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width={width} height={height} fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M 4 48 L 4 54 C 8 52 20 50 32 58 L 32 52 C 20 44 8 46 4 48 Z" fill="currentColor" stroke="none" />
    <path d="M 60 48 L 60 54 C 56 52 44 50 32 58 L 32 52 C 44 44 56 46 60 48 Z" fill="currentColor" stroke="none" />

    <path d="M 4 54 C 8 52 20 50 32 58" />
    <path d="M 60 54 C 56 52 44 50 32 58" />
    <line x1="4" y1="48" x2="4" y2="54" />
    <line x1="60" y1="48" x2="60" y2="54" />
    <line x1="32" y1="52" x2="32" y2="58" />

    <path d="M 32 24 C 20 16 8 18 4 20 L 4 48 C 8 46 20 44 32 52" />
    <path d="M 32 24 C 44 16 56 18 60 20 L 60 48 C 56 46 44 44 32 52" />

    <path d="M 4 29 C 8 27 20 25 32 33" stroke-width="1.5" />
    <path d="M 4 38 C 8 36 20 34 32 42" stroke-width="1.5" />
    <path d="M 60 29 C 56 27 44 25 32 33" stroke-width="1.5" />
    <path d="M 60 38 C 56 36 44 34 32 42" stroke-width="1.5" />

    <line x1="32" y1="24" x2="32" y2="52" />
</svg>
