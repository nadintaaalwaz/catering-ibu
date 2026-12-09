<script setup>
import { computed, ref } from 'vue';
import { Head, Link, usePage } from '@inertiajs/vue3';
import PublicLayout from '../../Layouts/PublicLayout.vue';
import MenuCard from '../../Components/MenuCard.vue';
import { rupiah, waLink } from '../../utils.js';
import { bunyi } from '../../suara.js';

const props = defineProps({
    menu: Object,
    related: Array,
});

const site = computed(() => usePage().props.site);

// Pilihan varian khusus nasi kotak (tambah atau ubah di sini kalau perlu)
const varianNasi = ['Ayam Goreng', 'Ayam Bakar', 'Ayam Pedas Manis'];

// Menu dianggap nasi kotak kalau nama/slug kategorinya mengandung "nasi"
const isNasi = computed(() =>
    /nasi/i.test(`${props.menu.category?.name ?? ''} ${props.menu.category?.slug ?? ''}`)
);

// Tanggal hari ini (waktu lokal) dalam format YYYY-MM-DD
const pad = (n) => String(n).padStart(2, '0');
const sekarang = new Date();
const today = `${sekarang.getFullYear()}-${pad(sekarang.getMonth() + 1)}-${pad(sekarang.getDate())}`;

const qty = ref(props.menu.min_order);
const varian = ref('');
const tanggal = ref('');
const note = ref('');

const qtyOk = computed(() => Number(qty.value) >= props.menu.min_order);
const total = computed(() => Number(qty.value || 0) * props.menu.price);

// Daftar kekurangan selain jumlah (jumlah punya pesan sendiri)
const kurang = computed(() => {
    const k = [];
    if (isNasi.value && !varian.value) k.push('varian');
    if (!tanggal.value) k.push('tanggal pesanan');
    else if (tanggal.value < today) k.push('tanggal tidak boleh sebelum hari ini');
    return k;
});

const valid = computed(() => qtyOk.value && kurang.value.length === 0);

// 2026-12-15 -> Selasa, 15 Desember 2026
const tanggalPanjang = computed(() => {
    if (!tanggal.value) return '';
    const [y, m, d] = tanggal.value.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
});

const order = computed(() => {
    let text = `Halo ${site.value?.business_name ?? ''}, saya ingin memesan:\n`;
    text += `- ${props.menu.name} x ${qty.value} (${rupiah(total.value)})\n`;
    if (isNasi.value && varian.value) {
        text += `- Varian: ${varian.value}\n`;
    }
    text += `- Tanggal pesanan: ${tanggalPanjang.value}\n`;
    if (note.value.trim()) {
        text += `\nCatatan: ${note.value.trim()}`;
    }
    return waLink(site.value, text);
});
</script>

<template>
    <Head :title="menu.name" />

    <PublicLayout>
        <Link href="/menu" class="mb-4 inline-block text-sm text-soga/70">&larr; Kembali ke menu</Link>

        <div class="grid gap-6 md:grid-cols-2">
            <div class="shoji-frame kisi-belakang relative aspect-4/3" style="--cols: 5; --rows: 4">
                <div class="relative z-10 h-full w-full p-5">
                    <img
                        v-if="menu.image_url"
                        :src="menu.image_url"
                        :alt="menu.name"
                        class="h-full w-full rounded-md object-cover shadow-xl ring-2 ring-kayu/60"
                    />
                    <div
                        v-else
                        class="flex h-full w-full items-center justify-center rounded-md bg-washi/70 text-soga/60 ring-2 ring-kayu/40"
                    >
                        Belum ada foto
                    </div>
                </div>
            </div>

            <div class="space-y-4">
                <p class="text-sm text-soga/60">{{ menu.category?.name }}</p>
                <h1 class="font-display text-3xl font-bold text-kon">{{ menu.name }}</h1>
                <p class="text-2xl font-bold text-torii">{{ rupiah(menu.price) }}</p>
                <p v-if="menu.description" class="whitespace-pre-line text-soga">
                    {{ menu.description }}
                </p>
                <p class="text-sm text-soga/60">Minimal pesan: {{ menu.min_order }}</p>

                <div
                    v-if="menu.is_available"
                    class="space-y-4 rounded-lg border border-soga/20 border-t-[3px] border-t-emas bg-kertas p-4 shadow-sm"
                >
                    <!-- Jumlah -->
                    <div>
                        <label class="label-admin">Jumlah</label>
                        <input v-model="qty" type="number" :min="menu.min_order" class="input-admin" />
                        <p v-if="!qtyOk" class="error-admin">Minimal pemesanan {{ menu.min_order }}.</p>
                    </div>

                    <!-- Varian: hanya untuk nasi kotak -->
                    <div v-if="isNasi">
                        <label class="label-admin">Pilihan lauk</label>
                        <select v-model="varian" class="input-admin">
                            <option value="" disabled>Pilih varian ayam...</option>
                            <option v-for="v in varianNasi" :key="v" :value="v">{{ v }}</option>
                        </select>
                    </div>

                    <!-- Tanggal -->
                    <div>
                        <label class="label-admin">Tanggal pesanan (untuk kapan?)</label>
                        <input v-model="tanggal" type="date" :min="today" class="input-admin" />
                        <p v-if="tanggalPanjang && tanggal >= today" class="mt-1 text-xs text-soga/70">
                            {{ tanggalPanjang }}
                        </p>
                    </div>

                    <!-- Catatan -->
                    <div>
                        <label class="label-admin">Catatan (opsional)</label>
                        <textarea
                            v-model="note"
                            rows="2"
                            class="input-admin"
                            :placeholder="
                                isNasi
                                    ? 'Alamat antar, jam kirim, dll.'
                                    : 'Tulisan di kue, alamat antar, dll.'
                            "
                        ></textarea>
                    </div>

                    <p class="text-sm">
                        Perkiraan total: <span class="font-bold">{{ rupiah(total) }}</span>
                    </p>

                    <a
                        v-if="valid"
                        :href="order"
                        target="_blank"
                        rel="noopener"
                        class="block rounded-lg bg-green-600 py-2.5 text-center font-medium text-white hover:bg-green-700"
                    >
                        Pesan via WhatsApp
                    </a>
                    <template v-else>
                        <span
                            class="block cursor-not-allowed rounded-lg bg-stone-300 py-2.5 text-center font-medium text-stone-500"
                        >
                            Pesan via WhatsApp
                        </span>
                        <p v-if="kurang.length" class="text-center text-xs text-soga/70">
                            Lengkapi dulu: {{ kurang.join(', ') }}
                        </p>
                    </template>
                </div>

                <p v-else class="rounded-lg bg-torii/10 px-4 py-3 text-torii">
                    Maaf, menu ini sedang habis.
                </p>
            </div>
        </div>

        <section v-if="related.length" class="mt-10">
            <h2 class="mb-3 font-display text-xl font-bold text-kon">Menu lainnya</h2>
            <div class="grid grid-cols-2 gap-4 md:grid-cols-3">
                <MenuCard v-for="m in related" :key="m.id" :menu="m" />
            </div>
        </section>
    </PublicLayout>
</template>