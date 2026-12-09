<script setup>
import { computed, ref } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import PublicLayout from '../../Layouts/PublicLayout.vue';
import SectionTitle from '../../Components/SectionTitle.vue';
import { waLink } from '../../utils.js';
import { bunyi } from '../../suara.js';

const site = computed(() => usePage().props.site);

// Animasi logo saat diklik / disentuh
const variasi = ['aksi-putar', 'aksi-lompat', 'aksi-goyang'];
const urutan = ref(0);
const aksi = ref('');
const sinar = ref(false);

const klikLogo = () => {
    aksi.value = '';
    sinar.value = false;
    requestAnimationFrame(() => {
        aksi.value = variasi[urutan.value % variasi.length];
        sinar.value = true;
        urutan.value++;
    });
};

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

const maps = 'https://maps.app.goo.gl/LWApGDPHdPLHFF4H8';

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
            <div class="absolute inset-0 bg-black/45 md:bg-transparent md:bg-linear-to-r md:from-black/70 md:via-black/25 md:to-transparent"></div>

            <div
                class="relative flex flex-col-reverse items-center gap-6 px-5 py-8 text-center md:grid md:grid-cols-[1fr_auto] md:gap-8 md:px-10 md:py-10 md:text-left"
            >
                <!-- Teks -->
                <div class="muncul w-full text-washi">
                    <p class="text-xs tracking-[0.2em] text-emas md:text-sm md:tracking-widest">
                        ꦱꦼꦱꦩ꧀ꦧꦸꦔꦤ꧀ · Hubungi Kami
                    </p>
                    <h1 class="mt-2 font-display text-3xl leading-tight font-bold md:text-4xl">
                        Mari Ngobrol, Mari Pesan
                    </h1>
                    <p class="mx-auto mt-3 max-w-xl text-sm text-washi/85 md:mx-0 md:text-base">
                        Ada acara atau hajatan? Ceritakan kebutuhanmu, kami siapkan aneka kue dan nasi kotak
                        untuk meramaikannya.
                    </p>
                    <a
                        :href="chat"
                        target="_blank"
                        rel="noopener"
                        class="tombol-wa mt-5 inline-block rounded-lg bg-green-600 px-5 py-2 text-sm font-medium text-white md:mt-6 md:px-6 md:py-2.5 md:text-base"
                    >
                        Chat via WhatsApp
                    </a>
                </div>

                <!-- Logo dengan lampu bersinar (ketuk untuk animasi) -->
                <div class="relative h-32 w-32 flex-none md:h-44 md:w-44">
                    <div class="lampu"></div>

                    <button
                        type="button"
                        class="logo-tombol relative z-10 h-full w-full rounded-full"
                        aria-label="Logo Alwa Kue, ketuk untuk animasi"
                        @click="klikLogo"
                    >
                        <img
                            src="/images/logo.jpg"
                            alt="Logo Alwa Kue"
                            class="h-full w-full rounded-full border-4 border-emas object-cover shadow-2xl"
                            :class="aksi"
                            @animationend="aksi = ''"
                        />
                    </button>

                    <!-- cincin cahaya yang melebar -->
                    <span v-if="sinar" class="gelombang" @animationend="sinar = false"></span>
                </div>
            </div>
        </section>

        <!-- Kartu info -->
        <section class="mt-6 grid gap-4 md:mt-8 md:grid-cols-2 md:gap-5">
            <!-- WhatsApp -->
            <article class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-5 shadow-sm md:p-6" style="--d: 0.1s">
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-11 w-11 flex-none place-items-center rounded-full bg-kayu-gelap text-emas md:h-12 md:w-12">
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
                            class="mt-3 block w-full rounded-lg bg-green-600 px-4 py-2.5 text-center text-sm font-medium text-white hover:bg-green-700 sm:inline-block sm:w-auto"
                        >
                            Chat sekarang
                        </a>
                    </div>
                </div>
            </article>

            <!-- Alamat -->
            <article
                v-if="site?.address"
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-5 shadow-sm md:p-6"
                style="--d: 0.2s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-11 w-11 flex-none place-items-center rounded-full bg-kayu-gelap text-emas md:h-12 md:w-12">
                        <svg viewBox="0 0 24 24" class="h-6 w-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
                            <circle cx="12" cy="10" r="2.5" />
                        </svg>
                    </span>
                    <div class="min-w-0 flex-1">
                        <h2 class="font-display text-xl text-kon">Alamat</h2>
                        <p class="mt-1 break-words text-soga">{{ site.address }}</p>
                        <a
                            :href="maps"
                            target="_blank"
                            rel="noopener"
                            class="mt-3 block w-full rounded-lg border border-emas px-4 py-2.5 text-center text-sm font-medium text-soga hover:bg-emas hover:text-black sm:inline-block sm:w-auto"
                        >
                            Buka di Google Maps
                        </a>
                    </div>
                </div>
            </article>

            <!-- Jam operasional -->
            <article
                v-if="site?.opening_hours"
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-5 shadow-sm md:p-6"
                style="--d: 0.3s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-11 w-11 flex-none place-items-center rounded-full bg-kayu-gelap text-emas md:h-12 md:w-12">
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
                class="kartu muncul rounded-xl border border-soga/20 bg-kertas p-5 shadow-sm md:p-6"
                style="--d: 0.4s"
            >
                <div class="flex items-start gap-4">
                    <span class="ikon grid h-11 w-11 flex-none place-items-center rounded-full bg-kayu-gelap text-emas md:h-12 md:w-12">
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
                            class="mt-3 block w-full rounded-lg border border-emas px-4 py-2.5 text-center text-sm font-medium text-soga hover:bg-emas hover:text-black sm:inline-block sm:w-auto"
                        >
                            Kunjungi Instagram
                        </a>
                    </div>
                </div>
            </article>
        </section>

        <!-- Cara memesan -->
        <section class="mt-10 md:mt-12">
            <SectionTitle title="Cara Memesan" sub="Mudah, hanya tiga langkah" />
            <ol class="grid gap-3 md:grid-cols-3 md:gap-4">
                <li
                    v-for="(s, i) in steps"
                    :key="i"
                    class="kartu muncul flex items-start gap-4 rounded-xl border border-soga/20 bg-kertas p-4 shadow-sm md:block md:p-5"
                    :style="`--d: ${0.5 + i * 0.15}s`"
                >
                    <span
                        class="grid h-10 w-10 flex-none place-items-center rounded-full bg-emas font-display text-lg font-bold text-black"
                    >
                        {{ i + 1 }}
                    </span>
                    <div>
                        <h3 class="text-lg text-kon md:mt-3">{{ s.title }}</h3>
                        <p class="mt-1 text-sm text-soga/80">{{ s.text }}</p>
                    </div>
                </li>
            </ol>

            <div class="mt-6">
                <Link
                    href="/menu"
                    class="block w-full rounded-lg bg-emas px-5 py-2.5 text-center font-medium text-black hover:brightness-110 sm:inline-block sm:w-auto"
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

/* Kartu terangkat saat disentuh (hanya perangkat dengan mouse) */
.kartu,
.ikon {
    transition:
        transform 0.25s ease,
        box-shadow 0.25s ease,
        border-color 0.25s ease;
}

@media (hover: hover) {
    .kartu:hover {
        transform: translateY(-6px);
        border-color: #c9a24b;
        box-shadow: 0 14px 30px -12px rgba(201, 162, 75, 0.55);
    }

    .kartu:hover .ikon {
        transform: rotate(-8deg) scale(1.1);
    }
}

/* Logo yang bisa diklik */
.logo-tombol {
    cursor: pointer;
    perspective: 700px;
    -webkit-tap-highlight-color: transparent;
}

.logo-tombol:focus-visible {
    outline: 3px solid #f2b94b;
    outline-offset: 4px;
}

@keyframes putar {
    0% {
        transform: rotateY(0deg) scale(1);
    }
    50% {
        transform: rotateY(180deg) scale(1.18);
    }
    100% {
        transform: rotateY(360deg) scale(1);
    }
}

@keyframes lompat {
    0%,
    100% {
        transform: translateY(0) scale(1, 1);
    }
    20% {
        transform: translateY(0) scale(1.12, 0.88);
    }
    50% {
        transform: translateY(-26px) scale(0.95, 1.06);
    }
    75% {
        transform: translateY(0) scale(1.1, 0.9);
    }
}

@keyframes goyang {
    0%,
    100% {
        transform: rotate(0deg);
    }
    15% {
        transform: rotate(-14deg) scale(1.08);
    }
    30% {
        transform: rotate(12deg) scale(1.08);
    }
    45% {
        transform: rotate(-9deg);
    }
    60% {
        transform: rotate(6deg);
    }
    75% {
        transform: rotate(-3deg);
    }
}

.aksi-putar {
    animation: putar 0.9s ease-in-out;
}

.aksi-lompat {
    animation: lompat 0.7s ease-out;
}

.aksi-goyang {
    animation: goyang 0.8s ease-in-out;
}

@keyframes gelombang {
    from {
        transform: scale(1);
        opacity: 0.85;
    }
    to {
        transform: scale(1.75);
        opacity: 0;
    }
}

.gelombang {
    position: absolute;
    inset: 0;
    z-index: 5;
    pointer-events: none;
    border-radius: 9999px;
    border: 3px solid #f2b94b;
    box-shadow: 0 0 22px rgba(242, 185, 75, 0.7);
    animation: gelombang 0.8s ease-out forwards;
}

/* Hormati pengguna yang mematikan animasi di perangkatnya.
   Animasi logo tidak dimatikan karena hanya jalan saat diketuk. */
@media (prefers-reduced-motion: reduce) {
    .muncul {
        opacity: 1;
        animation: none;
    }

    .tombol-wa {
        animation: none;
    }
}
</style>