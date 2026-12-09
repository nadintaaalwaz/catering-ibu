<script setup>
import { Head, useForm } from '@inertiajs/vue3';

const form = useForm({
    email: '',
    password: '',
    remember: false,
});

const submit = () => {
    form.post('/admin/login', {
        onFinish: () => form.reset('password'),
    });
};
</script>

<template>
    <Head title="Login Admin" />

    <div class="relative flex min-h-screen items-center justify-center overflow-hidden bg-kayu-gelap p-4">
        <div
            class="absolute inset-0"
            style="background-image: url('/images/kawung-emas.svg'); background-size: 80px 80px; opacity: 0.45"
        ></div>
        <div
            class="absolute inset-0"
            style="background: radial-gradient(circle at 50% 30%, rgba(242, 185, 75, 0.3), transparent 60%)"
        ></div>
        <div class="absolute inset-0 bg-black/40"></div>

        <div class="relative w-full max-w-sm">
            <!-- Logo dengan lampu -->
            <div class="relative mx-auto mb-6 h-24 w-24">
                <div class="lampu"></div>
                <img
                    src="/images/logo.jpg"
                    alt="Logo Alwa Kue"
                    class="relative z-10 h-full w-full rounded-full border-4 border-emas object-cover shadow-2xl"
                />
            </div>

            <h1
                class="mb-4 text-center font-display text-2xl font-bold text-white"
                style="text-shadow: 0 0 16px rgba(242, 185, 75, 0.5)"
            >
                Panel Admin
            </h1>

            <form @submit.prevent="submit" class="panel space-y-4 p-6">
                <div>
                    <label class="label-admin">Email</label>
                    <input v-model="form.email" type="email" class="input-admin" autofocus />
                    <p v-if="form.errors.email" class="error-admin">{{ form.errors.email }}</p>
                </div>

                <div>
                    <label class="label-admin">Password</label>
                    <input v-model="form.password" type="password" class="input-admin" />
                    <p v-if="form.errors.password" class="error-admin">{{ form.errors.password }}</p>
                </div>

                <label class="flex items-center gap-2 text-sm text-soga">
                    <input v-model="form.remember" type="checkbox" class="h-4 w-4 accent-emas" />
                    Ingat saya
                </label>

                <button type="submit" :disabled="form.processing" class="btn btn-emas w-full py-2.5">
                    Masuk
                </button>
            </form>

            <p class="mt-4 text-center text-xs text-washi/60">Khusus pengelola Alwa Kue</p>
        </div>
    </div>
</template>