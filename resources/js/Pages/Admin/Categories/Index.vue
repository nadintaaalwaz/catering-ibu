<script setup>
import { Head, Link, router } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';
import PageHeader from '../../../Components/PageHeader.vue';
import { konfirmasi } from '../../../composables/useConfirm.js';

defineProps({ categories: Array });

const remove = async (c) => {
    const ya = await konfirmasi({
        title: 'Hapus kategori ini?',
        message: `Kategori "${c.name}" akan dihapus. Kategori yang masih punya menu tidak bisa dihapus.`,
        confirmText: 'Ya, Hapus',
    });

    if (ya) {
        router.delete(`/admin/categories/${c.id}`, { preserveScroll: true });
    }
};
</script>

<template>
    <Head title="Kategori" />

    <AdminLayout>
        <PageHeader title="Kategori" sub="Kelompokkan menu agar mudah dicari pelanggan">
            <Link href="/admin/categories/create" class="btn btn-emas">+ Tambah Kategori</Link>
        </PageHeader>

        <div class="panel overflow-x-auto">
            <table class="tabel-admin">
                <thead>
                    <tr>
                        <th>Urutan</th>
                        <th>Nama</th>
                        <th>Jumlah Menu</th>
                        <th class="text-right">Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="c in categories" :key="c.id">
                        <td>{{ c.sort_order }}</td>
                        <td class="font-medium">{{ c.name }}</td>
                        <td>{{ c.menus_count }}</td>
                        <td class="text-right whitespace-nowrap">
                            <Link :href="`/admin/categories/${c.id}/edit`" class="btn btn-garis btn-kecil mr-2">
                                Ubah
                            </Link>
                            <button type="button" @click="remove(c)" class="btn btn-bahaya btn-kecil">
                                Hapus
                            </button>
                        </td>
                    </tr>
                    <tr v-if="categories.length === 0">
                        <td colspan="4" class="!py-8 text-center text-soga/60">Belum ada kategori.</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </AdminLayout>
</template>