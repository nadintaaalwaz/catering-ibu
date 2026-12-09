import { ref } from 'vue';

const KUNCI = 'alwa-suara';

const baca = () => {
    try {
        return localStorage.getItem(KUNCI) !== 'off';
    } catch {
        return true;
    }
};

export const suaraAktif = ref(baca());

export const setSuara = (nilai) => {
    suaraAktif.value = nilai;
    try {
        localStorage.setItem(KUNCI, nilai ? 'on' : 'off');
    } catch {
        // abaikan jika penyimpanan tidak tersedia
    }
};

let ctx;

const audio = () => {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
};

// Satu nada: frekuensi, durasi (detik), volume, jenis gelombang, geser ke frekuensi lain, jeda mulai
const nada = (freq, dur, vol = 0.12, jenis = 'sine', geser = null, mulai = 0) => {
    const c = audio();
    const t0 = c.currentTime + mulai;
    const osc = c.createOscillator();
    const gain = c.createGain();

    osc.type = jenis;
    osc.frequency.setValueAtTime(freq, t0);
    if (geser) osc.frequency.exponentialRampToValueAtTime(geser, t0 + dur);

    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
};

const daftar = {
    // dialog terbuka: gong lembut
    buka: () => {
        nada(330, 1.0, 0.14);
        nada(497, 0.8, 0.06);
        nada(826, 0.5, 0.04);
    },
    // dibatalkan: klik halus
    batal: () => nada(700, 0.07, 0.12, 'sine', 450),
    // hapus: bunyi "bug" rendah
    hapus: () => {
        nada(190, 0.3, 0.35, 'sine', 50);
        nada(900, 0.05, 0.08, 'triangle');
    },
    // konfirmasi biasa: dua nada naik
    ya: () => {
        nada(523, 0.2, 0.14);
        nada(784, 0.3, 0.14, 'sine', null, 0.09);
    },
    // sukses: lonceng naik
    sukses: () => {
        nada(659, 0.35, 0.12);
        nada(880, 0.35, 0.12, 'sine', null, 0.09);
        nada(1319, 0.5, 0.1, 'sine', null, 0.18);
    },
    // gagal: dengung rendah dua kali
    gagal: () => {
        nada(220, 0.22, 0.07, 'sawtooth', 150);
        nada(220, 0.22, 0.07, 'sawtooth', 150, 0.26);
    },
        // menuju WhatsApp: pop pendek + dua dentingan naik
    wa: () => {
        nada(520, 0.09, 0.2, 'sine', 900);
        nada(1175, 0.22, 0.14, 'sine', null, 0.1);
        nada(1568, 0.38, 0.11, 'sine', null, 0.2);
    },
};

export const bunyi = (nama) => {
    if (!suaraAktif.value) return;
    try {
        daftar[nama]?.();
    } catch {
        // browser memblokir audio: abaikan saja
    }
};