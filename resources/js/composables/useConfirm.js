import { reactive } from 'vue';

export const dialog = reactive({
    open: false,
    title: '',
    message: '',
    confirmText: 'Ya',
    cancelText: 'Batal',
    tone: 'danger', // 'danger' (merah) atau 'normal' (emas)
    resolve: null,
});

// Pemakaian: const ya = await konfirmasi({ title: '...', message: '...' })
export const konfirmasi = (opsi = {}) =>
    new Promise((resolve) => {
        Object.assign(dialog, {
            open: true,
            title: 'Konfirmasi',
            message: '',
            confirmText: 'Ya',
            cancelText: 'Batal',
            tone: 'danger',
            ...opsi,
            resolve,
        });
    });

export const tutup = (hasil) => {
    const selesai = dialog.resolve;
    dialog.open = false;
    dialog.resolve = null;
    selesai?.(hasil);
};