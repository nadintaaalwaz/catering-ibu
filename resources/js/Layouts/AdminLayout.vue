<script setup>
import { computed, watch } from 'vue';
import { Link, router, usePage } from '@inertiajs/vue3';
import ConfirmDialog from '../Components/ConfirmDialog.vue';
import { bunyi, setSuara, suaraAktif } from '../suara.js';

const page = usePage();
const flash = computed(() => page.props.flash ?? {});
const year = new Date().getFullYear();

const tabs = [
    { href: '/admin', label: 'Dashboard' },
    { href: '/admin/categories', label: 'Kategori' },
    { href: '/admin/menus', label: 'Menu' },
    { href: '/admin/settings', label: 'Pengaturan' },
];

const aktif = (href) =>
    href === '/admin' ? page.url.split('?')[0] === '/admin' : page.url.startsWith(href);

const logout = () => router.post('/admin/logout');

// Bunyi saat ada pesan sukses / gagal dari server
watch(
    flash,
    (f) => {
        if (f.success) bunyi('sukses');
        else if (f.error) bunyi('gagal');
    },
    { immediate: true }
);

const gantiSuara = () => {
    setSuara(!suaraAktif.value);
    if (suaraAktif.value) bunyi('ya');
};
</script>

<template>
    <div class="relative min-h-screen bg-washi">
        <!-- motif kawung samar di latar -->
        <div
            class="pointer-events-none fixed inset-0"
            style="background-image: url('/images/kawung-emas.svg'); background-size: 90px 90px; opacity: 0.08"
        ></div>

        <header class="navbar-gelap sticky top-0 z-30 text-washi">
            <div class="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-2.5">
                <Link href="/admin" class="relative inline-block px-4 py-1">
                    <span
                        class="pointer-events-none absolute -inset-x-2 -inset-y-1"
                        style="
                            background-image: url('/images/kawung-emas.svg');
                            background-size: 30px 30px;
                            opacity: 0.25;
                            -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
                            mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
                        "
                    ></span>
                    <span
                        class="relative font-display text-lg font-bold text-white sm:text-xl"
                        style="text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 14px rgba(242, 185, 75, 0.4)"
                    >
                        Alwa Kue <span class="text-emas">· Admin</span>
                    </span>
                </Link>

                <div class="flex items-center gap-2">
                    <a
                        href="/"
                        target="_blank"
                        class="hidden rounded-lg px-3 py-1.5 text-sm hover:text-emas sm:inline-block"
                    >
                        Lihat Web ↗
                    </a>

                    <!-- tombol suara -->
                    <button
                        type="button"
                        @click="gantiSuara"
                        class="grid h-9 w-9 place-items-center rounded-lg border border-emas/30 text-emas hover:bg-emas/15"
                        :title="suaraAktif ? 'Matikan suara' : 'Nyalakan suara'"
                        :aria-label="suaraAktif ? 'Matikan suara' : 'Nyalakan suara'"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            class="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                        >
                            <path d="M11 5 6 9H3v6h3l5 4V5Z" />
                            <template v-if="suaraAktif">
                                <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                                <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                            </template>
                            <path v-else d="M22 9l-6 6M16 9l6 6" />
                        </svg>
                    </button>

                    <button
                        type="button"
                        @click="logout"
                        class="rounded-lg border border-emas/50 px-3 py-1.5 text-sm text-emas hover:bg-emas hover:text-black"
                    >
                        Keluar
                    </button>
                </div>
            </div>

            <!-- tab menu -->
            <nav class="border-t border-emas/20">
                <div class="mx-auto flex max-w-5xl gap-1 overflow-x-auto px-4 text-sm">
                    <Link
                        v-for="t in tabs"
                        :key="t.href"
                        :href="t.href"
                        class="border-b-2 px-3 py-2.5 font-medium whitespace-nowrap transition"
                        :class="
                            aktif(t.href)
                                ? 'border-emas text-emas'
                                : 'border-transparent text-washi/80 hover:text-emas'
                        "
                    >
                        {{ t.label }}
                    </Link>
                    <a
                        href="/"
                        target="_blank"
                        class="border-b-2 border-transparent px-3 py-2.5 whitespace-nowrap text-washi/80 hover:text-emas sm:hidden"
                    >
                        Lihat Web ↗
                    </a>
                </div>
            </nav>
        </header>

        <main class="relative mx-auto max-w-5xl px-4 pt-6 pb-12">
            <div
                v-if="flash.success"
                class="mb-4 flex items-center gap-2 rounded-lg border-l-4 border-green-600 bg-green-50 px-4 py-3 text-green-800 shadow-sm"
            >
                <span>✓</span> {{ flash.success }}
            </div>
            <div
                v-if="flash.error"
                class="mb-4 flex items-center gap-2 rounded-lg border-l-4 border-torii bg-red-50 px-4 py-3 text-red-800 shadow-sm"
            >
                <span>!</span> {{ flash.error }}
            </div>

            <slot />
        </main>

        <footer class="relative pb-6 text-center text-xs text-soga/50">
            &copy; {{ year }} Alwa Kue · Panel Admin
        </footer>

        <ConfirmDialog />
    </div>
</template>