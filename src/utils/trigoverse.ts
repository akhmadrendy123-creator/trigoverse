/**
 * Pure logic and helper utilities for Trigoverse Visual Novel & Math Platform
 */

export interface DialogueItem {
  id: number;
  bg: string;
  char: string;
  name: string;
  text: string;
  effect?: 'alert' | 'none' | string;
}

export const INITIAL_DIALOGUES: DialogueItem[] = [
  { id: 1, bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-nguap.png", name: "Mikael", text: "Duh, El... soal trigonometri tadi benar-benar bikin otak mau pecah. Mending disuruh push rank game lima jam nonstop daripada ngerjain soal sudut-sudut ini.", effect: "none" },
  { id: 2, bg: "/assets/bg-kelas.jpg", char: "/assets/kaela-santai.png", name: "Kaela", text: "Santai kali, Kel. Materi itu penting buat hidup kita. Apalagi Oceanic adalah negara Kepulauan, pasti kita harus paham materi ini. Ayo semangat, Kel. Kita harus lulus tepat waktu biar bisa lanjut ke Akademi Oceanic.", effect: "none" },
  { id: 3, bg: "/assets/bg-kelas.jpg", char: "/assets/mikael-murung.png", name: "Mikael", text: "Ya mau, sih. Tapi serius, susah banget. Aku harus bener-bener fokus biar bisa paham. Kalo aku melamun bentar aja, hilanglah sudah...", effect: "none" },
  { id: 4, bg: "/assets/bg-hitam.jpg", char: "", name: "SYSTEM", text: "[SECURE LINE INCOMING - LEVEL OMEGA]", effect: "alert" },
  { id: 5, bg: "/assets/bg-hitam.jpg", char: "/assets/kaela-serius.png", name: "Kaela", text: "Panggilan enkripsi dari Markas Pusat. Ubah frekuensi audio ke Mode Privat, Mikael.", effect: "none" },
  { id: 6, bg: "/assets/bg-hitam.jpg", char: "/assets/mikael-siaga.png", name: "Mikael", text: "Terhubung. Agen Mikael dan Agen Kaela siap menerima instruksi.", effect: "none" },
  { id: 7, bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", name: "Jenderal", text: "Mikael, Kaela. Waktu bersantai kalian selesai. Kita punya situasi Darurat Nasional.", effect: "none" },
  { id: 8, bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", name: "Jenderal", text: "Tiga puluh menit yang lalu, Kilang Minyak Raksasa 'Aegis Ocean-X' milik negara di Laut Selatan disusupi dan dikuasai sepenuhnya oleh kelompok teroris siber 'Kastolan Network'.", effect: "none" },
  { id: 9, bg: "/assets/bg-hologram.jpg", char: "/assets/mikael-siaga.png", name: "Mikael", text: "Kilang Aegis-X? Bukankah itu penopang 60% pasokan energi negara kita, Jenderal?", effect: "none" },
  { id: 10, bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", name: "Jenderal", text: "Tepat. Mereka memblokir seluruh sistem navigasi, sistem laser pertahanan, dan meretas brankas kontrol utama kilang tersebut. Mereka mengunci seluruh sistem menggunakan kode enkripsi berbasis Fungsi dan Persamaan Trigonometri Kompleks.", effect: "none" },
  { id: 11, bg: "/assets/bg-hologram.jpg", char: "/assets/kaela-serius.png", name: "Kaela", text: "Jadi kalau kita salah memasukkan alur pembacaan radar atau salah memecahkan persamaan sistemnya...", effect: "none" },
  { id: 12, bg: "/assets/bg-hologram.jpg", char: "/assets/jenderal.png", name: "Jenderal", text: "Kilang minyak itu bisa meledak dan mengisolasi pasokan energi seluruh negeri. Tugas kalian berdua: Menyusup ke Kilang Aegis-X, ambil alih sistem pemindai radar, retas brankas kontrol, dan matikan pertahanan laser teroris.", effect: "none" },
  { id: 13, bg: "/assets/bg-hologram.jpg", char: "/assets/mikael-senyum.png", name: "Mikael", text: "Siap dilaksanakan, Jenderal! Ternyata pelajaran trigonometri di kelas tadi ada gunanya juga.", effect: "none" },
  { id: 14, bg: "/assets/bg-helikopter.jpg", char: "/assets/kaela-serius.png", name: "Kaela", text: "Helikopter penjemput sudah di atas gedung sekolah. Ayo bergerak, Mikael!", effect: "none" }
];

/**
 * Checks if dimensions represent portrait mode (height > width)
 */
export function isPortraitOrientation(width: number, height: number): boolean {
  return height > width;
}

/**
 * Determines speaker badge styling based on name
 */
export function getSpeakerTheme(name: string): {
  color: string;
  badgeBg: string;
  badgeBorder: string;
  textColor: string;
  role: string;
} {
  switch (name.toUpperCase()) {
    case 'MIKAEL':
      return {
        color: '#06b6d4',
        badgeBg: 'bg-cyan-950/80',
        badgeBorder: 'border-cyan-400',
        textColor: 'text-cyan-300',
        role: 'AGEN OPERASI'
      };
    case 'KAELA':
      return {
        color: '#ec4899',
        badgeBg: 'bg-pink-950/80',
        badgeBorder: 'border-pink-400',
        textColor: 'text-pink-300',
        role: 'AGEN TAKTIS & TEKNOLOGI'
      };
    case 'JENDERAL':
      return {
        color: '#eab308',
        badgeBg: 'bg-amber-950/80',
        badgeBorder: 'border-amber-400',
        textColor: 'text-amber-300',
        role: 'KOMANDAN PUSAT MARKAS'
      };
    case 'SYSTEM':
      return {
        color: '#ef4444',
        badgeBg: 'bg-red-950/90',
        badgeBorder: 'border-red-500 animate-pulse',
        textColor: 'text-red-400',
        role: 'ENCRYPTED TRANSMISSION'
      };
    default:
      return {
        color: '#38bdf8',
        badgeBg: 'bg-slate-900/80',
        badgeBorder: 'border-sky-400',
        textColor: 'text-sky-300',
        role: 'UNKNOWN TRANSMISSION'
      };
  }
}

/**
 * Calculates next dialogue step:
 * returns { nextIndex, isCompleted }
 */
export function stepDialogue(currentIndex: number, totalCount: number): {
  nextIndex: number;
  isCompleted: boolean;
} {
  if (currentIndex + 1 >= totalCount) {
    return { nextIndex: currentIndex, isCompleted: true };
  }
  return { nextIndex: currentIndex + 1, isCompleted: false };
}

/**
 * Trigonometric calculation helper for Aegis radar calibration
 */
export function calculateTrigRadar(angleDegrees: number) {
  const rad = (angleDegrees * Math.PI) / 180;
  return {
    sin: Number(Math.sin(rad).toFixed(4)),
    cos: Number(Math.cos(rad).toFixed(4)),
    tan: angleDegrees % 180 === 90 ? null : Number(Math.tan(rad).toFixed(4)),
    identityCheck: Number((Math.sin(rad) ** 2 + Math.cos(rad) ** 2).toFixed(4)) === 1
  };
}
