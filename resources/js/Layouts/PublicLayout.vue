<script setup>
import { computed } from 'vue';
import { Link, usePage } from '@inertiajs/vue3';
import { waLink } from '../utils.js';
import { bunyi } from '../suara.js';

const page = usePage();
const site = computed(() => page.props.site);
const isAdmin = computed(() => page.props.isAdmin);
const year = new Date().getFullYear();

const chat = computed(() =>
    waLink(site.value, `Halo ${site.value?.business_name ?? ''}, saya ingin bertanya tentang menu.`)
);
</script>

<template>
    <div class="flex min-h-screen flex-col">
        <!-- Navbar -->
        <header class="navbar-gelap text-washi">
            <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3">
                <Link href="/" class="relative inline-block px-4 py-1.5 sm:px-7">
                    <!-- motif kawung di belakang tulisan, memudar ke tepi -->
                    <span
                        class="pointer-events-none absolute -inset-x-3 -inset-y-1"
                        style="
                            background-image: url('/images/kawung-emas.svg');
                            background-size: 36px 36px;
                            opacity: 0.4;
                            -webkit-mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
                            mask-image: radial-gradient(ellipse at center, #000 20%, transparent 72%);
                        "
                    ></span>

                    <span
                        class="relative font-display text-2xl font-bold tracking-wide text-white"
                        style="text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9), 0 0 16px rgba(242, 185, 75, 0.45)"
                    >
                        {{ site?.business_name ?? 'Alwa Kue' }}
                    </span>
                </Link>
                <nav class="flex items-center gap-4 text-[13px] font-medium sm:gap-5 sm:text-sm">
                    <Link href="/" class="hover:text-emas">Beranda</Link>
                    <Link href="/menu" class="hover:text-emas">Menu</Link>
                    <Link href="/kontak" class="hover:text-emas">Kontak</Link>
                    <Link
                        v-if="isAdmin"
                        href="/admin"
                        class="rounded bg-emas px-2 py-1 text-xs text-black"
                    >
                        Panel Admin
                    </Link>
                </nav>
            </div>
        </header>

        <main class="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-24 sm:pt-8">
            <slot />
        </main>

        <!-- Footer -->
        <footer class="footer-gelap text-washi/80">
            <div class="mx-auto grid max-w-5xl justify-items-center gap-6 px-4 py-8 text-center text-sm md:grid-cols-[auto_1fr_auto] md:justify-items-start md:text-left">
                <img
                    src="/images/logo.jpg"
                    alt="Logo"
                    class="h-16 w-16 rounded-full border-2 border-emas object-cover shadow-[0_0_16px_rgba(242,185,75,0.5)]"
                />

                <div class="space-y-1">
                    <p class="font-display text-lg font-bold text-emas">{{ site?.business_name }}</p>
                    <p class="text-washi/60">Aneka Kue | Nasi Kotak</p>
                    <p v-if="site?.address">{{ site.address }}</p>
                    <p v-if="site?.opening_hours">Buka: {{ site.opening_hours }}</p>
                </div>

              <div class="flex flex-row gap-5 md:flex-col md:gap-1">  
                    <Link href="/menu" class="hover:text-emas">Menu</Link>
                    <Link href="/kontak" class="hover:text-emas">Kontak</Link>
                    <a
                        v-if="site?.instagram_url"
                        :href="site.instagram_url"
                        target="_blank"
                        rel="noopener"
                        class="hover:text-emas"
                    >
                        Instagram
                    </a>
                </div>
            </div>
            <div class="border-t border-emas/20 py-3 text-center text-xs text-washi/50">
                &copy; {{ year }} {{ site?.business_name }}
            </div>
        </footer>

        <!-- Tombol WhatsApp mengambang -->
        <a
            :href="chat" @click="bunyi('wa')"
            target="_blank"
            rel="noopener"
            class="fixed right-4 bottom-4 rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-green-700"
        >
            Chat WhatsApp
        </a>
    </div>
</template>