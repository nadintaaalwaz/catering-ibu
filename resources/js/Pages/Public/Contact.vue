<script setup>
import { computed } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import PublicLayout from '../../Layouts/PublicLayout.vue';
import SectionTitle from '../../Components/SectionTitle.vue';
import { waLink } from '../../utils.js';

const site = computed(() => usePage().props.site);

const chat = computed(() =>
    waLink(site.value, `Halo ${site.value?.business_name ?? ''}, saya ingin bertanya.`)
);

// 6285875206802 -> 0858-7520-6802
const waPretty = computed(() => {
    const n = site.value?.whatsapp_number ?? '';
    const local = n.startsWith('62') ? '0' + n.slice(2) : n;
    return local.replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3');
});

// https://www.instagram.com/alwa_kue?avpt=... -> @alwa_kue
const igHandle = computed(() => {
    try {
        const u = new URL(site.value.instagram_url);
        const seg = u.pathname.split('/').filter(Boolean)[0];
        return seg ? '@' + seg : 'Instagram';
    } catch {
        return 'Instagram';
    }
});

const maps = computed(
    () =>
        'https://www.google.com/maps/search/?api=1&query=' +
        encodeURIComponent(site.value?.address ?? '')
);

const steps = [
    { title: 'Pilih menu', text: 'Lihat daftar kue dan nasi kotak, lalu tentukan jumlah yang kamu butuhkan.' },
    { title: 'Kirim lewat WhatsApp', text: 'Tombol pesan di tiap menu sudah menyiapkan pesannya, tinggal dikirim.' },
    { title: 'Kami konfirmasi', text: 'Kami balas dengan konfirmasi harga, jadwal, dan pengambilan atau pengantaran.' },
];
</script>

<template>
    <Head title="Kontak" />

    <PublicLayout>
        <!-- Hero -->
        <section class="relative overflow-hidden rounded-xl border-2 border-emas/50 bg-kayu-gelap">
            <div
                class="absolute inset-0"
                style="background-image: url('/images/kawung-emas.svg'); background-size: 80px 80px; opacity: 0.5"
            ></div>
            <div class="hero-cahaya absolute inset-0"></div>
            <div class="absolute inset-0 bg-linear-to-r from-black/70 via-black/25 to-transparent"></div>

            <div class="relative grid items-center gap-6 px-6 py-10 md:grid-cols-[1fr_auto] md:px-10">
                <div class="muncul text-washi">
                    <p class="text-sm tracking-widest text-emas">お問い合わせ · Hubungi Kami</p>
                    <h1 class="mt-2 font-display text-4xl font-bold">Mari Ngobrol, Mari Pesan</h1>
                    <p class="mt-3 max-w-xl text-washi/85">
                        Ada acara atau hajatan? Ceritakan kebutuhanmu, kami siapkan aneka kue dan nasi kotak
                        untuk meramaikannya.
                    </p>
                    <a
                        :href="chat"
                        target="_blank"
                        rel="noopener"
                        class="tombol-wa mt-6 inline-block rounded-lg bg-green-600 px-6 py-2.5 font-medium text-white"
                    >
                        Chat via WhatsApp
                    </a>
                </div>

                <!-- Logo dengan lampu bersinar -->
                <div class="relative mx-auto h-36 w-36 md:h-44 md:w-44">
                    <div class="lampu"></div>
                    <img
                        src="/images/logo.jpg"
                        alt="Logo Alwa Kue"
                        class="relative z-10 h-full w-full rounded-full border-4 border-emas object-cover shadow-2xl"
                    />
                </div>
            </div>
        </section>

        <!-- Kartu info -->
        <section class="mt-8 grid gap-5 md:grid-cols-2">
            <!-- WhatsApp -->
            <article class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-6 shadow-sm" style="--d: 0.1s">
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-12 w-12 flex-none place-items-center rounded-full bg-kayu-gelap text-emas">
                        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 20l1.2-5.2A8.4 8.4 0 1 1 21 11.5Z" />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                        <h2 class="font-display text-xl text-kon">WhatsApp</h2>
                        <p class="mt-1 text-lg font-semibold">{{ waPretty }}</p>
                        <p class="text-sm text-soga/70">Cara termudah untuk memesan</p>
                        <a
                            :href="chat"
                            target="_blank"
                            rel="noopener"
                            class="mt-3 inline-block rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
                        >
                            Chat sekarang
                        </a>
                    </div>
                </div>
            </article>

            <!-- Alamat -->
            <article
                v-if="site?.address"
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-6 shadow-sm"
                style="--d: 0.2s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-12 w-12 flex-none place-items-center rounded-full bg-kayu-gelap text-emas">
                        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                            <circle cx="12" cy="10" r="2.5" />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                        <h2 class="font-display text-xl text-kon">Alamat</h2>
                        <p class="mt-1 text-soga">{{ site.address }}</p>
                        <a
                            :href="maps"
                            target="_blank"
                            rel="noopener"
                            class="mt-3 inline-block rounded-lg border border-emas px-4 py-2 text-sm font-medium text-soga hover:bg-emas hover:text-black"
                        >
                            Buka di Google Maps
                        </a>
                    </div>
                </div>
            </article>

            <!-- Jam operasional -->
            <article
                v-if="site?.opening_hours"
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-6 shadow-sm"
                style="--d: 0.3s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-12 w-12 flex-none place-items-center rounded-full bg-kayu-gelap text-emas">
                        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="9" />
                            <path d="M12 7v5l3 2" />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                        <h2 class="font-display text-xl text-kon">Jam Operasional</h2>
                        <p class="mt-1 text-soga">{{ site.opening_hours }}</p>
                        <p class="text-sm text-soga/70">Pesan di luar jam buka akan kami balas saat buka.</p>
                    </div>
                </div>
            </article>

            <!-- Instagram -->
            <article
                v-if="site?.instagram_url"
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-6 shadow-sm"
                style="--d: 0.4s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-12 w-12 flex-none place-items-center rounded-full bg-kayu-gelap text-emas">
                        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4" />
                            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                        <h2 class="font-display text-xl text-kon">Instagram</h2>
                        <p class="mt-1 text-lg font-semibold">{{ igHandle }}</p>
                        <p class="text-sm text-soga/70">Intip foto hasil karya terbaru kami</p>
                        <a
                            :href="site.instagram_url"
                            target="_blank"
                            rel="noopener"
                            class="mt-3 inline-block rounded-lg border border-emas px-4 py-2 text-sm font-medium text-soga hover:bg-emas hover:text-black"
                        >
                            Kunjungi Instagram
                        </a>
                    </div>
                </div>
            </article>
        </section>

        <!-- Cara memesan -->
        <section class="mt-12">
            <SectionTitle title="Cara Memesan" sub="Mudah, hanya tiga langkah" />
            <ol class="grid gap-4 md:grid-cols-3">
                <li
                    v-for="(s, i) in steps"
                    :key="i"
                    class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-5 shadow-sm"
                    :style="`--d: ${0.5 + i * 0.15}s`"
                >
                    <span class="grid h-10 w-10 place-items-center rounded-full bg-emas font-display text-lg font-bold text-black">
                        {{ i + 1 }}
                    </span>
                    <h3 class="mt-3 text-lg text-kon">{{ s.title }}</h3>
                    <p class="mt-1 text-sm text-soga/80">{{ s.text }}</p>
                </li>
            </ol>

            <div class="mt-6">
                <Link
                    href="/menu"
                    class="inline-block rounded-lg bg-emas px-5 py-2 font-medium text-black hover:brightness-110"
                >
                    Lihat Menu
                </Link>
            </div>
        </section>
    </PublicLayout>
</template>

<style scoped>
/* Muncul perlahan dari bawah, bergantian lewat --d */
@keyframes naik {
    from {
        opacity: 0;
        transform: translateY(18px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

.muncul {
    opacity: 0;
    animation: naik 0.7s ease-out forwards;
    animation-delay: var(--d, 0s);
}

/* Tombol WhatsApp berdenyut halus */
@keyframes denyut {
    0% {
        box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55);
    }
    70% {
        box-shadow: 0 0 0 14px rgba(34, 197, 94, 0);
    }
    100% {
        box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);
    }
}

.tombol-wa {
    animation: denyut 2.2s infinite;
}

/* Kartu terangkat saat disentuh */
.kartu {
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        border-color 0.25s ease;
}

.kartu:hover {
    transform: translateY(-6px);
    border-color: #c9a24b;
    box-shadow: 0 14px 30px -12px rgba(201, 162, 75, 0.55);
}

.ikon {
    transition: transform 0.25s ease;
}

.kartu:hover .ikon {
    transform: rotate(-8deg) scale(1.1);
}

/* Hormati pengguna yang mematikan animasi di perangkatnya */
@media (prefers-reduced-motion: reduce) {
    .muncul {
        opacity: 1;
        animation: none;
    }

    .tombol-wa {
        animation: none;
    }

    .kartu:hover {
        transform: none;
    }
}
</style>