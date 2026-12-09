<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import PublicLayout from '../../Layouts/PublicLayout.vue';
import MenuCard from '../../Components/MenuCard.vue';
import SectionTitle from '../../Components/SectionTitle.vue';
import { waLink } from '../../utils.js';
import { bunyi } from '../../suara.js';

defineProps({
    featured: Array,
    categories: Array,
});

const site = computed(() => usePage().props.site);

const order = computed(() =>
    waLink(site.value, `Halo ${site.value?.business_name ?? ''}, saya ingin memesan.`)
);
</script>

<template>
    <Head title="Beranda" />

    <PublicLayout>
        <!-- Hero: latar batik kawung + jendela shoji -->
        <section class="relative overflow-hidden rounded-xl border-2 border-emas/50 bg-kayu-gelap">
            <div
                class="absolute inset-0"
                style="background-image: url('/images/kawung-emas.svg'); background-size: 80px 80px; opacity: 0.6"
            ></div>
            <div class="hero-cahaya absolute inset-0"></div>
            <div class="absolute inset-0 bg-black/45 md:bg-transparent md:bg-linear-to-r md:from-black/70 md:via-black/25 md:to-transparent"></div>

            <div class="relative grid items-center gap-6 px-5 py-8 md:grid-cols-[1fr_auto] md:gap-8 md:px-10 md:py-10">
                <div class="text-center text-washi md:text-left">
                    <p class="text-xs tracking-[0.2em] text-emas md:text-sm md:tracking-widest">Sugeng Rawuh · ꦱꦸꦒꦼꦁꦫꦮꦸꦃ </p>
                    <h1 class="mt-2 font-display text-3xl leading-tight font-bold md:text-4xl">{{ site?.business_name }}</h1>
                    <p class="mx-auto mt-3 max-w-xl text-sm text-washi/85 md:mx-0 md:text-base">
                        {{ site?.about || 'Aneka kue dan nasi kotak untuk berbagai acara.' }}
                    </p>
                    <div class="mt-5 flex flex-wrap justify-center gap-3 md:mt-6 md:justify-start">
                        <Link href="/menu"class="rounded-lg bg-emas px-5 py-2 font-medium text-black shadow-[0_0_16px_rgba(242,185,75,0.45)] hover:brightness-110">
                            Lihat Menu
                        </Link>
                        <a
                            :href="order" @click="bunyi('wa')"
                            target="_blank"
                            rel="noopener"
                            class="rounded-lg bg-green-600 px-5 py-2 font-medium text-white"
                        >
                            Pesan via WhatsApp
                        </a>
                    </div>
                </div>

                <!-- Jendela: kumiko | shoji (logo + lampu) | kumiko -->
                <div class="jendela mx-auto w-52 sm:w-60 md:w-72">
                    <div class="kumiko"></div>

                    <div class="shoji-frame aspect-3/4 flex-1" style="--cols: 2; --rows: 3">
                        <!-- sinar lampu di belakang logo -->
                        <div class="lampu"></div>

                        <!-- logo di depan kisi-kisi -->
                        <div class="relative z-10 flex h-full w-full items-center justify-center p-5">
                            <img
                                src="/images/logo.jpg"
                                alt="Logo Alwa Kue"
                                class="aspect-square w-full rounded-full object-cover shadow-2xl"
                            />
                        </div>
                    </div>

                    <div class="kumiko"></div>
                </div>
            </div>
        </section>

        <!-- Kategori -->
        <section class="mt-10">
            <SectionTitle title="Kategori" sub="Pilih sesuai kebutuhan acaramu" />
            <div class="flex flex-wrap gap-3">
                <Link
                    v-for="c in categories"
                    :key="c.id"
                    :href="`/menu?category=${c.slug}`"
                    class="rounded-full border border-soga/30 bg-kertas px-4 py-2 text-sm hover:border-emas"
                >
                    {{ c.name }} ({{ c.menus_count }})
                </Link>
            </div>
        </section>

        <!-- Menu unggulan -->
        <section class="mt-10">
            <SectionTitle title="Menu Unggulan" sub="人気のお品 · Favorit pelanggan" />
            <div v-if="featured.length" class="grid grid-cols-2 gap-4 md:grid-cols-3">
                <MenuCard v-for="m in featured" :key="m.id" :menu="m" />
            </div>
            <p v-else class="text-soga/60">Belum ada menu unggulan.</p>
        </section>
    </PublicLayout>
</template>