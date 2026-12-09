<script setup>
defineProps({
    title: String,
    sub: String,
});
</script>

<template>
    <div class="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
            <h1 class="font-display text-2xl font-bold text-kon md:text-3xl">{{ title }}</h1>
            <p v-if="sub" class="text-sm text-soga/70">{{ sub }}</p>
            <div class="ornamen mt-2 w-48"><span class="text-xs">◆</span></div>
        </div>
        <div class="flex flex-wrap gap-2">
            <slot />
        </div>
    </div>
</template>