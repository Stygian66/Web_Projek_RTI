// Script generator dataset - jalankan dengan: node generate_dataset.cjs
const fs = require('fs');

// ─── BANK KATA TOXIC ─────────────────────────────────────────

const toxicSubjects = [
  'kamu', 'lo', 'lu', 'dia', 'mereka', 'kalian', 'orang itu', 'si dia',
  'makhluk itu', 'manusia itu', 'si bodoh itu', 'si sombong itu',
  'si pemalas itu', 'si egois itu', 'si pembohong itu',
];

const toxicAdj = [
  'bodoh', 'goblok', 'tolol', 'idiot', 'dungu', 'bloon', 'brengsek', 'bangsat', 'bajingan',
  'menyebalkan', 'nyebelin', 'annoying', 'frustasi', 'payah', 'lemah', 'loser', 'gagal',
  'kampungan', 'norak', 'jahat', 'licik', 'curang', 'pengecut', 'penghianat', 'hipokrit',
  'munafik', 'penipu', 'pembohong', 'narsis', 'arogan', 'sombong', 'angkuh', 'egois',
  'serakah', 'tamak', 'rakus', 'busuk', 'jelek', 'buruk', 'najis', 'kotor', 'jijik',
  'sampah', 'parasit', 'benalu', 'useless', 'worthless', 'pathetic', 'stupid', 'dumb',
  'trash', 'garbage', 'disgusting', 'horrible', 'terrible', 'awful', 'brainless',
  'clueless', 'hopeless', 'reject', 'moron', 'imbecile', 'biadab', 'barbar', 'primitif',
  'tak tahu malu', 'tidak berguna', 'tidak ada otaknya', 'malas', 'pemalas',
  'pengganggu', 'pengacau', 'perusak', 'penggoda', 'penghancur',
];

const toxicIntensifier = [
  'sangat', 'benar-benar', 'sungguh', 'amat', 'luar biasa', 'parah', 'banget',
  'poll', 'bgt', 'habis-habisan', 'mampus', 'abis', 'sekali', 'total',
  'teramat', 'paling', 'super', 'ultra', 'mega', 'hyper',
];

const toxicEnding = [
  'sih!', 'deh!', 'tuh!', '!!!', '!!', 'kok bisa!', 'ya ampun!', 'hadeh!',
  'cape deh!', 'gak habis pikir!', 'asli!', 'beneran!', 'serius!',
  'tolong deh!', 'sadar diri dong!', 'introspeksi diri lah!',
  'mending diam!', 'tidak perlu berkomentar!', 'menyesal kenal kamu!',
  'nggak nyangka!', 'kecewa banget!', 'sungguh mengecewakan!',
  'sayang sekali!', 'miris banget!', 'gue nyerah!',
];

const toxicTemplates = [
  (s, a, i, e) => `Dasar ${s} ${a} banget ${e}`,
  (s, a, i, e) => `${s} ${i} ${a} ${e}`,
  (s, a, i, e) => `Kenapa sih ${s} harus se${a} ini ${e}`,
  (s, a, i, e) => `${s} emang ${a} dari dulu ${e}`,
  (s, a, i, e) => `Gue muak sama ${s} yang ${a} ${e}`,
  (s, a, i, e) => `${s} tuh ${i} ${a} ${e}`,
  (s, a, i, e) => `Ga ada gunanya ${s}, ${a} ${e}`,
  (s, a, i, e) => `Ampun deh ${s} tu ${a} banget ${e}`,
  (s, a, i, e) => `Tobat deh ${s}, ${a} ${e}`,
  (s, a, i, e) => `Mending ${s} diam aja, ${a} ${e}`,
  (s, a, i, e) => `Gue gak habis pikir sama ${s} yang ${a} ${e}`,
  (s, a, i, e) => `Cape gue liat ${s} yang ${a} terus ${e}`,
  (s, a, i, e) => `Itu ${s} ${a} banget sih, gak ada otaknya ${e}`,
  (s, a, i, e) => `Semua orang tau ${s} emang ${a} ${e}`,
  (s, a, i, e) => `${s} layak dapet karma, ${a} banget ${e}`,
  (s, a, i, e) => `Ga percaya ada ${s} se${a} ini ${e}`,
  (s, a, i, e) => `${s} seharusnya malu, ${a} banget kelakuannya ${e}`,
  (s, a, i, e) => `${s} tuh ${a} dan ga berguna ${e}`,
  (s, a, i, e) => `Rugi banget kenal ${s}, ${a} dan menyebalkan ${e}`,
  (s, a, i, e) => `${s} bikin dunia jadi lebih buruk, ${a} ${e}`,
  (s, a, i, e) => `Sebel banget sama ${s}, ${a} poll ${e}`,
  (s, a, i, e) => `${s} adalah contoh ${a} yang parah ${e}`,
  (s, a, i, e) => `${s} tuh ${a}, ga ada yang mau dengerin ${e}`,
  (s, a, i, e) => `Bosan banget sama ${s} yang ${a} terus ${e}`,
  (s, a, i, e) => `Reject banget ${s}, ${a} bgt ${e}`,
  (s, a, i, e) => `${s} emang ${i} ${a} dari awal ${e}`,
  (s, a, i, e) => `Kenapa ${s} harus ${a} gini, nyebelin banget ${e}`,
  (s, a, i, e) => `${s} itu ${a} dan tidak ada harapan ${e}`,
  (s, a, i, e) => `Gue sebal sama ${s} yang selalu ${a} ${e}`,
  (s, a, i, e) => `${s} payah banget, ${i} ${a} sih ${e}`,
  (s, a, i, e) => `Ternyata ${s} emang ${a} ya, kecewa banget ${e}`,
];

// ─── BANK KATA NON-TOXIC ─────────────────────────────────────

const positiveSubjects = [
  'kamu', 'lo', 'kalian', 'tim ini', 'kreatornya', 'admin', 'kakak', 'teman',
  'sahabat', 'semua orang di sini', 'komunitas ini', 'penulisnya', 'pembuat konten',
  'channel ini', 'akun ini', 'sang penulis', 'para kreator',
];

const positiveAdj = [
  'bagus', 'baik', 'indah', 'keren', 'mantap', 'luar biasa', 'amazing', 'wonderful',
  'excellent', 'awesome', 'fantastic', 'brilliant', 'outstanding', 'perfect', 'beautiful',
  'stunning', 'impressive', 'remarkable', 'incredible', 'great', 'superb', 'terbaik',
  'sempurna', 'menakjubkan', 'memukau', 'membanggakan', 'inspiratif', 'motivatif',
  'kreatif', 'inovatif', 'produktif', 'bermanfaat', 'berguna', 'informatif', 'edukatif',
  'berkualitas', 'bermutu', 'thoughtful', 'insightful', 'meaningful', 'helpful',
  'supportive', 'encouraging', 'uplifting', 'heartwarming', 'genuine', 'authentic',
  'luar biasa sekali', 'benar-benar bagus', 'sangat membantu', 'sangat inspiratif',
];

const positiveNoun = [
  'konten', 'video', 'postingan', 'tulisan', 'karya', 'hasil kerja', 'ide', 'gagasan',
  'kreasi', 'desain', 'produk', 'layanan', 'penjelasan', 'informasi', 'tutorial',
  'panduan', 'tips', 'pengalaman', 'cerita', 'kisah', 'pencapaian', 'semangat',
  'dedikasi', 'usaha', 'upaya', 'kontribusi', 'sharing', 'ilmu', 'wawasan', 'insight',
  'review', 'ulasan', 'analisis', 'pembahasan', 'materi', 'pelajaran',
];

const positiveEnding = [
  'sekali!', 'banget!', 'bgt!', 'poll!', 'terus berkarya!', 'semangat terus!',
  'jangan berhenti!', 'lanjutkan!', 'keep it up!', 'great job!', 'well done!',
  'amazing work!', 'proud of you!', 'love this!', 'mantap jiwa!', 'salut!',
  'keren abis!', 'top markotop!', 'recommended banget!', 'wajib ditonton!',
  'gue support!', 'keep going!', 'stay awesome!', 'you rock!', 'respect banget!',
];

const positiveTemplates = [
  (s, a, n, e) => `${s} ${a} banget ${e}`,
  (s, a, n, e) => `Wah ${s} emang ${a} ${e}`,
  (s, a, n, e) => `Terus semangat ${s}, ${n}mu ${a} banget ${e}`,
  (s, a, n, e) => `${s} menjadi panutan yang ${a} ${e}`,
  (s, a, n, e) => `Makasih udah ada ${s}, kontennya ${a} ${e}`,
];

// ─── GENERATOR ───────────────────────────────────────────────

function generateAll(templates, p1, p2, p3, p4, target) {
  const results = new Set();
  outer:
  for (let ti = 0; ti < templates.length; ti++) {
    for (let ai = 0; ai < p1.length; ai++) {
      for (let bi = 0; bi < p2.length; bi++) {
        for (let ci = 0; ci < p3.length; ci++) {
          for (let di = 0; di < p4.length; di++) {
            const text = templates[ti](p1[ai], p2[bi], p3[ci], p4[di]).trim();
            results.add(text);
            if (results.size >= target) break outer;
          }
        }
      }
    }
  }
  return [...results];
}

console.log('Generating 5000 toxic entries...');
const toxicTexts = generateAll(
  toxicTemplates, toxicSubjects, toxicAdj, toxicIntensifier, toxicEnding, 5000
);

console.log('Generating 5000 non-toxic entries...');
const nonToxicTexts = generateAll(
  positiveTemplates, positiveSubjects, positiveAdj, positiveNoun, positiveEnding, 5000
);

console.log(`Generated: ${toxicTexts.length} toxic, ${nonToxicTexts.length} non-toxic`);

// Buat isi file TypeScript
let output = `// Dataset Komentar Bahasa Indonesia
// Total: ${toxicTexts.length} toxic + ${nonToxicTexts.length} non-toxic = ${toxicTexts.length + nonToxicTexts.length} sampel
// Auto-generated dengan variasi template exhaustive + bank kata

export interface DatasetItem {
  text: string;
  label: 'toxic' | 'non-toxic';
}

export const dataset: DatasetItem[] = [
`;

toxicTexts.forEach((text) => {
  const escaped = text.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  output += `  { text: '${escaped}', label: 'toxic' },\n`;
});

nonToxicTexts.forEach((text, idx) => {
  const escaped = text.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
  const comma = idx < nonToxicTexts.length - 1 ? ',' : '';
  output += `  { text: '${escaped}', label: 'non-toxic' }${comma}\n`;
});

output += `];

export const toxicDataset: DatasetItem[] = dataset.filter(d => d.label === 'toxic');
export const nonToxicDataset: DatasetItem[] = dataset.filter(d => d.label === 'non-toxic');

export const datasetStats = {
  total: dataset.length,
  toxic: toxicDataset.length,
  nonToxic: nonToxicDataset.length,
};

export function getSample(label: 'toxic' | 'non-toxic', count = 10): DatasetItem[] {
  const pool = label === 'toxic' ? toxicDataset : nonToxicDataset;
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function searchDataset(query: string): DatasetItem[] {
  const q = query.toLowerCase();
  return dataset.filter(d => d.text.toLowerCase().includes(q));
}
`;

fs.writeFileSync('./src/data/dataset.ts', output, 'utf8');
const stats = fs.statSync('./src/data/dataset.ts');
console.log(`\n✅ File dataset.ts berhasil dibuat!`);
console.log(`   Ukuran: ${(stats.size / 1024).toFixed(1)} KB`);
console.log(`   Total entri: ${toxicTexts.length + nonToxicTexts.length}`);
