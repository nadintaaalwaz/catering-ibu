<script setup>
import { ref } from 'vue';
import { Head, Link, useForm } from '@inertiajs/vue3';
import AdminLayout from '../../../Layouts/AdminLayout.vue';
import PageHeader from '../../../Components/PageHeader.vue';

const props = defineProps({
    menu: Object,
    categories: Array,
});

const form = useForm({
    category_id: props.menu?.category_id ?? props.categories[0]?.id ?? '',
    name: props.menu?.name ?? '',
    description: props.menu?.description ?? '',
    price: props.menu?.price ?? '',
    min_order: props.menu?.min_order ?? 1,
    is_available: props.menu?.is_available ?? true,
    is_featured: props.menu?.is_featured ?? false,
    image: null,
});

const preview = ref(props.menu?.image_url ?? null);

const onFile = (e) => {
    const file = e.target.files[0];
    form.image = file ?? null;
    if (file) {
        preview.value = URL.createObjectURL(file);
    }
};

const submit = () => {
    if (props.menu) {
        // Upload file butuh POST + _method=put
        form
            .transform((data) => ({ ...data, _method: 'put' }))
            .post(`/admin/menus/${props.menu.id}`, { forceFormData: true });
    } else {
        form.post('/admin/menus', { forceFormData: true });
    }
};
</script>

<template>
    <Head :title="menu ? 'Ubah Menu' : 'Tambah Menu'" />

    <AdminLayout>
        <PageHeader
            :title="menu ? 'Ubah Menu' : 'Tambah Menu'"
            sub="Isi data dengan jelas agar pelanggan mudah memesan"
        />

        <form @submit.prevent="submit" class="panel max-w-2xl space-y-5 p-5 md:p-6">
            <div>
                <label class="label-admin">Kategori</label>
                <select v-model="form.category_id" class="input-admin">
                    <option v-for="c in categories" :key="c.id" :value="c.id">{{ c.name }}</option>
                </select>
                <p v-if="form.errors.category_id" class="error-admin">{{ form.errors.category_id }}</p>
            </div>

            <div>
                <label class="label-admin">Nama menu</label>
                <input v-model="form.name" type="text" class="input-admin" />
                <p v-if="form.errors.name" class="error-admin">{{ form.errors.name }}</p>
            </div>

            <div>
                <label class="label-admin">Deskripsi</label>
                <textarea
                    v-model="form.description"
                    rows="3"
                    class="input-admin"
                    placeholder="Isi paket, ukuran, dll."
                ></textarea>
                <p v-if="form.errors.description" class="error-admin">{{ form.errors.description }}</p>
            </div>

            <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="label-admin">Harga (Rp)</label>
                    <input v-model="form.price" type="number" min="0" class="input-admin" />
                    <p v-if="form.errors.price" class="error-admin">{{ form.errors.price }}</p>
                </div>
                <div>
                    <label class="label-admin">Minimal pesan</label>
                    <input v-model="form.min_order" type="number" min="1" class="input-admin" />
                    <p v-if="form.errors.min_order" class="error-admin">{{ form.errors.min_order }}</p>
                </div>
            </div>

            <div>
                <label class="label-admin">Foto</label>
                <div class="flex flex-wrap items-start gap-4">
                    <div class="shoji-frame kisi-belakang relative aspect-4/3 w-40 flex-none" style="--cols: 3; --rows: 3">
                        <div class="relative z-10 h-full w-full p-2">
                            <img
                                v-if="preview"
                                :src="preview"
                                alt="Pratinjau"
                                class="h-full w-full rounded object-cover shadow ring-1 ring-kayu/60"
                            />
                            <div
                                v-else
                                class="grid h-full w-full place-items-center rounded bg-washi/70 text-xs text-soga/60 ring-1 ring-kayu/40"
                            >
                                Belum ada foto
                            </div>
                        </div>
                    </div>

                    <div class="min-w-0 flex-1">
                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            @change="onFile"
                            class="block w-full text-sm file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-kayu-gelap file:px-4 file:py-2 file:text-sm file:font-semibold file:text-emas hover:file:bg-black"
                        />
                        <p class="mt-2 text-xs text-soga/60">JPG, PNG, atau WEBP, maksimal 8 MB.</p>
                    </div>
                </div>
                <p v-if="form.errors.image" class="error-admin">{{ form.errors.image }}</p>
            </div>

            <div class="flex flex-wrap gap-3">
                <label
                    class="flex cursor-pointer items-center gap-2 rounded-lg border border-soga/20 bg-white px-3 py-2 text-sm"
                >
                    <input v-model="form.is_available" type="checkbox" class="h-4 w-4 accent-emas" />
                    Tersedia
                </label>
                <label
                    class="flex cursor-pointer items-center gap-2 rounded-lg border border-soga/20 bg-white px-3 py-2 text-sm"
                >
                    <input v-model="form.is_featured" type="checkbox" class="h-4 w-4 accent-emas" />
                    Tampilkan di beranda (unggulan)
                </label>
            </div>

            <div class="flex gap-3 border-t border-soga/10 pt-5">
                <button type="submit" :disabled="form.processing" class="btn btn-emas">Simpan</button>
                <Link href="/admin/menus" class="btn btn-garis">Batal</Link>
            </div>
        </form>
    </AdminLayout>
</template>