<script setup>
import { Head, useForm } from '@inertiajs/vue3';
import AdminLayout from '../../Layouts/AdminLayout.vue';
import PageHeader from '../../Components/PageHeader.vue';

const props = defineProps({ setting: Object });

const form = useForm({
    business_name: props.setting.business_name ?? '',
    whatsapp_number: props.setting.whatsapp_number ?? '',
    address: props.setting.address ?? '',
    opening_hours: props.setting.opening_hours ?? '',
    instagram_url: props.setting.instagram_url ?? '',
    about: props.setting.about ?? '',
});

const submit = () => form.put('/admin/settings', { preserveScroll: true });
</script>

<template>
    <Head title="Pengaturan" />

    <AdminLayout>
        <PageHeader title="Pengaturan Usaha" sub="Info ini tampil di beranda, kontak, dan footer" />

        <form @submit.prevent="submit" class="space-y-5">
            <section class="panel max-w-2xl space-y-4 p-5 md:p-6">
                <h2 class="font-display text-lg text-kon">Identitas &amp; Kontak</h2>

                <div>
                    <label class="label-admin">Nama usaha</label>
                    <input v-model="form.business_name" type="text" class="input-admin" />
                    <p v-if="form.errors.business_name" class="error-admin">{{ form.errors.business_name }}</p>
                </div>

                <div>
                    <label class="label-admin">Nomor WhatsApp</label>
                    <input
                        v-model="form.whatsapp_number"
                        type="text"
                        class="input-admin"
                        placeholder="0812-3456-7890"
                    />
                    <p class="mt-1 text-xs text-soga/60">
                        Boleh diawali 0 atau +62, otomatis diubah ke format 62.
                    </p>
                    <p v-if="form.errors.whatsapp_number" class="error-admin">
                        {{ form.errors.whatsapp_number }}
                    </p>
                </div>

                <div>
                    <label class="label-admin">Link Instagram</label>
                    <input
                        v-model="form.instagram_url"
                        type="url"
                        class="input-admin"
                        placeholder="https://instagram.com/akun-kamu"
                    />
                    <p v-if="form.errors.instagram_url" class="error-admin">{{ form.errors.instagram_url }}</p>
                </div>
            </section>

            <section class="panel max-w-2xl space-y-4 p-5 md:p-6">
                <h2 class="font-display text-lg text-kon">Lokasi &amp; Jam Buka</h2>

                <div>
                    <label class="label-admin">Alamat</label>
                    <textarea v-model="form.address" rows="2" class="input-admin"></textarea>
                    <p v-if="form.errors.address" class="error-admin">{{ form.errors.address }}</p>
                </div>

                <div>
                    <label class="label-admin">Jam operasional</label>
                    <input
                        v-model="form.opening_hours"
                        type="text"
                        class="input-admin"
                        placeholder="Senin - Sabtu, 07.00 - 17.00"
                    />
                    <p v-if="form.errors.opening_hours" class="error-admin">{{ form.errors.opening_hours }}</p>
                </div>
            </section>

            <section class="panel max-w-2xl space-y-4 p-5 md:p-6">
                <h2 class="font-display text-lg text-kon">Tentang Usaha</h2>

                <div>
                    <label class="label-admin">Teks sambutan di beranda</label>
                    <textarea v-model="form.about" rows="4" class="input-admin"></textarea>
                    <p v-if="form.errors.about" class="error-admin">{{ form.errors.about }}</p>
                </div>
            </section>

            <button type="submit" :disabled="form.processing" class="btn btn-emas">Simpan Pengaturan</button>
        </form>
    </AdminLayout>
</template>