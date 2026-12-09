<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { dialog, tutup } from '../composables/useConfirm.js';
import { bunyi } from '../suara.js';

const tombolBatal = ref(null);
const tombolYa = ref(null);

watch(
    () => dialog.open,
    async (buka) => {
        document.body.style.overflow = buka ? 'hidden' : '';
        if (buka) {
            bunyi('buka');
            await nextTick();
            // dialog berbahaya: fokus awal di "Batal" supaya aman
            (dialog.tone === 'danger' ? tombolBatal : tombolYa).value?.focus();
        }
    }
);

const batal = () => {
    bunyi('batal');
    tutup(false);
};

const ya = () => {
    bunyi(dialog.tone === 'danger' ? 'hapus' : 'ya');
    tutup(true);
};

const onKey = (e) => {
    if (dialog.open && e.key === 'Escape') {
        e.preventDefault();
        batal();
    }
};

onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => {
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
});
</script>

<template>
    <Teleport to="body">
        <Transition name="dlg">
            <div v-if="dialog.open" class="fixed inset-0 z-100 flex items-center justify-center p-4">
                <!-- latar gelap -->
                <div class="absolute inset-0 bg-black/70 backdrop-blur-sm" @click="batal"></div>

                <!-- kotak dialog -->
                <div
                    role="alertdialog"
                    aria-modal="true"
                    aria-labelledby="dlg-judul"
                    aria-describedby="dlg-isi"
                    class="dlg-panel relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-emas/60 bg-kayu-gelap text-washi shadow-2xl"
                >
                    <div
                        class="absolute inset-0"
                        style="background-image: url('/images/kawung-emas.svg'); background-size: 70px 70px; opacity: 0.3"
                    ></div>
                    <div
                        class="absolute inset-0"
                        style="background: radial-gradient(circle at 50% 0%, rgba(242, 185, 75, 0.3), transparent 62%)"
                    ></div>

                    <div class="relative px-6 pt-8 pb-6 text-center">
                        <!-- ikon bercahaya -->
                        <div class="relative mx-auto mb-4 h-20 w-20">
                            <div class="lampu"></div>
                            <div
                                class="dlg-ikon relative z-10 grid h-full w-full place-items-center rounded-full border-4 border-emas bg-black text-emas shadow-xl"
                            >
                                <svg
                                    v-if="dialog.tone === 'danger'"
                                    viewBox="0 0 24 24"
                                    class="h-9 w-9"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                >
                                    <path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3" />
                                </svg>
                                <svg
                                    v-else
                                    viewBox="0 0 24 24"
                                    class="h-9 w-9"
                                    fill="none"
                                    stroke="currentColor"
                                    stroke-width="1.8"
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                >
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01" />
                                </svg>
                            </div>
                        </div>

                        <h2 id="dlg-judul" class="font-display text-2xl font-bold text-white">
                            {{ dialog.title }}
                        </h2>
                        <p id="dlg-isi" class="mt-2 text-sm text-washi/80">{{ dialog.message }}</p>

                        <div class="ornamen mx-auto mt-4 w-40"><span class="text-xs">◆</span></div>

                        <div class="mt-6 grid grid-cols-2 gap-3">
                            <button
                                ref="tombolBatal"
                                type="button"
                                class="rounded-lg border border-emas/60 px-4 py-2.5 font-semibold text-emas transition hover:bg-emas/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-emas"
                                @click="batal"
                            >
                                {{ dialog.cancelText }}
                            </button>
                            <button
                                ref="tombolYa"
                                type="button"
                                class="rounded-lg px-4 py-2.5 font-semibold transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                                :class="
                                    dialog.tone === 'danger'
                                        ? 'bg-torii text-white shadow-[0_0_16px_rgba(179,38,30,0.5)]'
                                        : 'bg-emas text-black shadow-[0_0_16px_rgba(242,185,75,0.4)]'
                                "
                                @click="ya"
                            >
                                {{ dialog.confirmText }}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<style scoped>
.dlg-enter-active,
.dlg-leave-active {
    transition: opacity 0.2s ease;
}

.dlg-enter-from,
.dlg-leave-to {
    opacity: 0;
}

.dlg-enter-active .dlg-panel {
    animation: dlg-muncul 0.35s cubic-bezier(0.2, 1.2, 0.4, 1);
}

.dlg-leave-active .dlg-panel {
    transition:
        transform 0.15s ease,
        opacity 0.15s ease;
    transform: scale(0.92);
    opacity: 0;
}

@keyframes dlg-muncul {
    from {
        transform: scale(0.85) translateY(14px);
        opacity: 0;
    }
    to {
        transform: none;
        opacity: 1;
    }
}

@keyframes dlg-goyang {
    0%,
    100% {
        transform: rotate(0deg);
    }
    20% {
        transform: rotate(-12deg);
    }
    40% {
        transform: rotate(10deg);
    }
    60% {
        transform: rotate(-6deg);
    }
    80% {
        transform: rotate(3deg);
    }
}

.dlg-ikon {
    animation: dlg-goyang 0.6s 0.25s ease-in-out;
}
</style>