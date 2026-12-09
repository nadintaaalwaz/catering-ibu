<script setup>
import { computed } from 'vue';
import { Head, Link } from '@inertiajs/vue3';
import AdminLayout from '../../Layouts/AdminLayout.vue';
import { rupiah } from '../../utils.js';

const props = defineProps({
    totalMenus: { type: Number, default: 0 },
    totalCategories: { type: Number, default: 0 },
    totalAvailable: { type: Number, default: 0 },
    totalFeatured: { type: Number, default: 0 },
    recent: { type: Array, default: () => [] },
});

const sapaan = computed(() => {
    const h = new Date().getHours();
    if (h < 11) return 'Selamat pagi';
    if (h < 15) return 'Selamat siang';
    if (h < 18) return 'Selamat sore';
    return 'Selamat malam';
});

const tanggal = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
});

const stats = computed(() => [
    {
        label: 'Total Menu',
        value: props.totalMenus,
        href: '/admin/menus',
        icon: 'M4 6h16M4 12h16M4 18h10',
    },
    {
        label: 'Menu Tersedia',
        value: props.totalAvailable,
        href: '/admin/menus',
        icon: 'M5 13l4 4L19 7',
        note: `${Math.max(props.totalMenus - props.totalAvailable, 0)} menu habis`,
    },
    {
        label: 'Menu Unggulan',
        value: props.totalFeatured,
        href: '/admin/menus',
        icon: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z',
        note: 'Tampil di beranda',
    },
    {
        label: 'Kategori',
        value: props.totalCategories,
        href: '/admin/categories',
        icon: 'M20 12l-8 8-9-9V4h7l10 8ZM7.5 7.5h.01',
    },
]);
</script>

<template>
    <Head title="Dashboard Admin" />

    <AdminLayout>
        <!-- Sapaan -->
        <section class="relative mb-6 overflow-hidden rounded-xl border-2 border-emas/50 bg-kayu-gelap">
            <div
                class="absolute inset-0"
                style="background-image: url('/images/kawung-emas.svg'); background-size: 80px 80px; opacity: 0.5"
            ></div>
            <div class="hero-cahaya absolute inset-0"></div>
            <div class="absolute inset-0 bg-black/40"></div>

            <div class="relative px-5 py-6 text-washi md:px-8 md:py-8">
                <p class="text-xs tracking-[0.2em] text-emas">{{ tanggal }}</p>
                <h1 class="mt-1 font-display text-2xl font-bold md:text-3xl">{{ sapaan }}, Admin!</h1>
                <p class="mt-1 max-w-xl text-sm text-washi/80">
                    Kelola menu, kategori, dan info usaha dari sini.
                </p>
                <div class="mt-4 flex flex-wrap gap-3">
                    <Link href="/admin/menus/create" class="btn btn-emas">+ Tambah Menu</Link>
                    <Link
                        href="/admin/categories/create"
                        class="btn border border-emas/60 text-emas hover:bg-emas hover:text-black"
                    >
                        + Tambah Kategori
                    </Link>
                </div>
            </div>
        </section>

        <!-- Statistik -->
        <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Link v-for="s in stats" :key="s.label" :href="s.href" class="panel kartu-stat block p-4 md:p-5">
                <div class="flex items-center gap-3">
                    <span class="grid h-11 w-11 flex-none place-items-center rounded-full bg-kayu-gelap text-emas">
                        <svg
                            viewBox="0 0 24 24"
                            class="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path :d="s.icon" />
                        </svg>
                    </span>
                    <div class="min-w-0">
                        <p class="text-xs text-soga/70">{{ s.label }}</p>
                        <p class="font-display text-2xl font-bold text-kon">{{ s.value }}</p>
                    </div>
                </div>
                <p v-if="s.note" class="mt-2 text-xs text-soga/60">{{ s.note }}</p>
            </Link>
        </div>

        <!-- Menu terbaru -->
        <section class="panel mt-6 overflow-hidden">
            <div class="flex items-center justify-between px-5 py-3">
                <h2 class="font-display text-lg text-kon">Menu Terbaru</h2>
                <Link href="/admin/menus" class="text-sm text-soga underline decoration-emas hover:text-kon">
                    Lihat semua
                </Link>
            </div>

            <ul v-if="recent.length" class="divide-y divide-soga/10 border-t border-soga/10">
                <li v-for="m in recent" :key="m.id" class="flex items-center gap-3 px-5 py-3">
                    <img
                        v-if="m.image_url"
                        :src="m.image_url"
                        :alt="m.name"
                        class="h-11 w-11 flex-none rounded-lg object-cover ring-1 ring-soga/20"
                    />
                    <div
                        v-else
                        class="grid h-11 w-11 flex-none place-items-center rounded-lg bg-washi text-xs text-soga/40 ring-1 ring-soga/20"
                    >
                        -
                    </div>

                    <div class="min-w-0 flex-1">
                        <p class="truncate font-medium">{{ m.name }}</p>
                        <p class="text-xs text-soga/60">{{ m.category?.name }}</p>
                    </div>

                    <div class="text-right">
                        <p class="text-sm font-semibold text-torii">{{ rupiah(m.price) }}</p>
                        <p class="text-xs" :class="m.is_available ? 'text-green-700' : 'text-torii'">
                            {{ m.is_available ? 'Tersedia' : 'Habis' }}
                        </p>
                    </div>

                    <Link :href="`/admin/menus/${m.id}/edit`" class="btn btn-garis btn-kecil">Ubah</Link>
                </li>
            </ul>
            <p v-else class="border-t border-soga/10 px-5 py-6 text-center text-sm text-soga/60">
                Belum ada menu. Mulai dengan menambahkan menu pertama.
            </p>
        </section>
    </AdminLayout>
</template>