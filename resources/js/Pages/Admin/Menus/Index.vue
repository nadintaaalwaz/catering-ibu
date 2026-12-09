<script setup>
import { computed, ref } from 'vue';
import { Head, Link, router } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';
import PageHeader from '../../../Components/PageHeader.vue';
import { rupiah } from '../../../utils.js';
import { konfirmasi } from '../../../composables/useConfirm.js';

const props = defineProps({ menus: Array });

const q = ref('');

const list = computed(() => {
    const kata = q.value.trim().toLowerCase();
    return kata ? props.menus.filter((m) => m.name.toLowerCase().includes(kata)) : props.menus;
});

const toggle = (m) => {
    router.patch(`/admin/menus/${m.id}/toggle`, {}, { preserveScroll: true });
};

const remove = async (m) => {
    const ya = await konfirmasi({
        title: 'Hapus menu ini?',
        message: `"${m.name}" akan dihapus permanen beserta fotonya.`,
        confirmText: 'Ya, Hapus',
    });

    if (ya) {
        router.delete(`/admin/menus/${m.id}`, { preserveScroll: true });
    }
};
</script>

<template>
    <Head title="Menu" />

    <AdminLayout>
        <PageHeader title="Menu" :sub="`${menus.length} menu terdaftar`">
            <Link href="/admin/menus/create" class="btn btn-emas">+ Tambah Menu</Link>
        </PageHeader>

        <input v-model="q" type="search" placeholder="Cari menu..." class="input-admin mb-4" />

        <!-- Tampilan layar lebar: tabel -->
        <div class="panel hidden overflow-hidden md:block">
            <table class="tabel-admin">
                <thead>
                    <tr>
                        <th>Foto</th>
                        <th>Nama</th>
                        <th>Kategori</th>
                        <th>Harga</th>
                        <th>Min.</th>
                        <th>Status</th>
                        <th class="text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="m in list" :key="m.id">
                        <td>
                            <img
                                v-if="m.image_url"
                                :src="m.image_url"
                                :alt="m.name"
                                class="h-12 w-12 rounded-lg object-cover ring-1 ring-soga/20"
                            />
                            <div
                                v-else
                                class="grid h-12 w-12 place-items-center rounded-lg bg-washi text-xs text-soga/40 ring-1 ring-soga/20"
                            >
                                -
                            </div>
                        </td>
                        <td class="font-medium">
                            {{ m.name }}
                            <span v-if="m.is_featured" class="ml-1 text-xs text-amber-600">★ Unggulan</span>
                        </td>
                        <td>{{ m.category?.name }}</td>
                        <td class="font-semibold text-torii">{{ rupiah(m.price) }}</td>
                        <td>{{ m.min_order }}</td>
                        <td>
                            <button
                                type="button"
                                @click="toggle(m)"
                                class="rounded-full px-3 py-1 text-xs font-semibold"
                                :class="m.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-torii'"
                            >
                                {{ m.is_available ? 'Tersedia' : 'Habis' }}
                            </button>
                        </td>
                        <td class="text-right whitespace-nowrap">
                            <Link :href="`/admin/menus/${m.id}/edit`" class="btn btn-garis btn-kecil mr-2">
                                Ubah
                            </Link>
                            <button type="button" @click="remove(m)" class="btn btn-bahaya btn-kecil">
                                Hapus
                            </button>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <!-- Tampilan HP: kartu -->
        <div class="space-y-3 md:hidden">
            <article v-for="m in list" :key="m.id" class="panel p-3">
                <div class="flex gap-3">
                    <img
                        v-if="m.image_url"
                        :src="m.image_url"
                        :alt="m.name"
                        class="h-16 w-16 flex-none rounded-lg object-cover ring-1 ring-soga/20"
                    />
                    <div
                        v-else
                        class="grid h-16 w-16 flex-none place-items-center rounded-lg bg-washi text-xs text-soga/40 ring-1 ring-soga/20"
                    >
                        -
                    </div>

                    <div class="min-w-0 flex-1">
                        <p class="leading-tight font-semibold">
                            {{ m.name }}
                            <span v-if="m.is_featured" class="text-amber-600">★</span>
                        </p>
                        <p class="text-xs text-soga/60">{{ m.category?.name }} · min. {{ m.min_order }}</p>
                        <p class="mt-0.5 text-sm font-bold text-torii">{{ rupiah(m.price) }}</p>
                    </div>
                </div>

                <div class="mt-3 flex items-center justify-between gap-2 border-t border-soga/10 pt-3">
                    <button
                        type="button"
                        @click="toggle(m)"
                        class="rounded-full px-3 py-1 text-xs font-semibold"
                        :class="m.is_available ? 'bg-green-100 text-green-800' : 'bg-red-100 text-torii'"
                    >
                        {{ m.is_available ? 'Tersedia' : 'Habis' }}
                    </button>
                    <div class="flex gap-2">
                        <Link :href="`/admin/menus/${m.id}/edit`" class="btn btn-garis btn-kecil">Ubah</Link>
                        <button type="button" @click="remove(m)" class="btn btn-bahaya btn-kecil">Hapus</button>
                    </div>
                </div>
            </article>
        </div>

        <p v-if="list.length === 0" class="panel p-6 text-center text-soga/60">Menu tidak ditemukan.</p>
    </AdminLayout>
</template>