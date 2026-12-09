<script setup>
import { Head, Link, useForm } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';
import PageHeader from '../../../Components/PageHeader.vue';

const props = defineProps({ category: Object });

const form = useForm({
    name: props.category?.name ?? '',
    sort_order: props.category?.sort_order ?? 0,
});

const submit = () => {
    if (props.category) {
        form.put(`/admin/categories/${props.category.id}`);
    } else {
        form.post('/admin/categories');
    }
};
</script>

<template>
    <Head :title="category ? 'Ubah Kategori' : 'Tambah Kategori'" />

    <AdminLayout>
        <PageHeader :title="category ? 'Ubah Kategori' : 'Tambah Kategori'" />

        <form @submit.prevent="submit" class="panel max-w-md space-y-4 p-6">
            <div>
                <label class="label-admin">Nama kategori</label>
                <input v-model="form.name" type="text" class="input-admin" autofocus />
                <p v-if="form.errors.name" class="error-admin">{{ form.errors.name }}</p>
            </div>

            <div>
                <label class="label-admin">Urutan tampil</label>
                <input v-model="form.sort_order" type="number" min="0" class="input-admin" />
                <p class="mt-1 text-xs text-soga/60">Angka kecil tampil lebih dulu.</p>
                <p v-if="form.errors.sort_order" class="error-admin">{{ form.errors.sort_order }}</p>
            </div>

            <div class="flex gap-3">
                <button type="submit" :disabled="form.processing" class="btn btn-emas">Simpan</button>
                <Link href="/admin/categories" class="btn btn-garis">Batal</Link>
            </div>
        </form>
    </AdminLayout>
</template>