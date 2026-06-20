// Mock AI analyzer simulating Random Forest + TF-IDF
// Menggunakan dataset 10.000 sampel (5.000 toxic + 5.000 non-toxic)

import { dataset } from '../data/dataset';

export interface AnalysisResult {
  label: 'toxic' | 'non-toxic';
  confidence: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  action: string;
  toxicityScore: number;
  categories: { name: string; score: number }[];
}

// ─── Ekstrak semua kata unik dari dataset sebagai pattern ─────

const toxicWords = new Set<string>();
const nonToxicWords = new Set<string>();

dataset.forEach(item => {
  const words = item.text
    .toLowerCase()
    .replace(/[!?.,"']/g, '')
    .split(/\s+/)
    .filter(w => w.length > 2);

  if (item.label === 'toxic') {
    words.forEach(w => toxicWords.add(w));
  } else {
    words.forEach(w => nonToxicWords.add(w));
  }
});

// Toxic-exclusive words (tidak ada di non-toxic)
const toxicPatterns = [...toxicWords].filter(w => !nonToxicWords.has(w));

// Non-toxic-exclusive words (tidak ada di toxic)
const nonToxicPatterns = [...nonToxicWords].filter(w => !toxicWords.has(w));

// ─── Fungsi Analisis Komentar ────────────────────────────────

export function analyzeComment(text: string): AnalysisResult {
  const lower = text.toLowerCase().replace(/[!?.,"']/g, '');
  const words = lower.split(/\s+/);

  let toxicScore = 0;
  let nonToxicScore = 0;

  // Pencocokan berbasis kata dari dataset 10.000 sampel
  words.forEach(word => {
    if (toxicPatterns.includes(word)) toxicScore += 20;
    if (nonToxicPatterns.includes(word)) nonToxicScore += 12;
  });

  // Deteksi frasa toksik multi-kata
  const toxicPhrases = [
    'dasar bodoh', 'dasar goblok', 'dasar anjing', 'dasar bangsat',
    'gue benci', 'gue muak', 'muak gue', 'ga berguna', 'ga ada gunanya',
    'sampah masyarakat', 'mending minggir', 'mending pergi',
    'kill yourself', 'get out', 'hate hate', 'stupid stupid',
  ];
  toxicPhrases.forEach(phrase => {
    if (lower.includes(phrase)) toxicScore += 35;
  });

  // Deteksi frasa positif multi-kata
  const nonToxicPhrases = [
    'terima kasih', 'makasih ya', 'sangat membantu', 'bermanfaat banget',
    'semangat terus', 'jangan menyerah', 'keep it up', 'great job',
    'well done', 'love this', 'proud of you', 'inspirasi banget',
  ];
  nonToxicPhrases.forEach(phrase => {
    if (lower.includes(phrase)) nonToxicScore += 25;
  });

  // Faktor variance: tanda seru & huruf kapital
  const exclaims = (text.match(/!/g) || []).length;
  const capsRatio = (text.match(/[A-Z]/g) || []).length / Math.max(text.length, 1);
  toxicScore += exclaims * 4 + capsRatio * 25;

  // Normalisasi probabilitas
  const total = toxicScore + nonToxicScore + 20;
  const rawToxicProb = (toxicScore + 10) / total;

  // Tambahkan noise terkontrol untuk variasi demo
  const noise = (Math.random() - 0.5) * 0.08;
  const toxicProb = Math.max(0.05, Math.min(0.97, rawToxicProb + noise));

  const isToxic = toxicProb > 0.45;
  const confidence = Math.round(isToxic ? toxicProb * 100 : (1 - toxicProb) * 100);

  let riskLevel: AnalysisResult['riskLevel'];
  let action: string;

  if (!isToxic) {
    riskLevel = 'Low';
    action = 'Tidak ada tindakan yang diperlukan — konten aman untuk dipublikasikan';
  } else if (confidence < 70) {
    riskLevel = 'Medium';
    action = 'Tandai untuk ditinjau secara manual sebelum dipublikasikan';
  } else if (confidence < 85) {
    riskLevel = 'High';
    action = 'Tahan konten dan kirim peringatan kepada pengguna';
  } else {
    riskLevel = 'Critical';
    action = 'Segera hapus konten dan teruskan ke moderator';
  }

  return {
    label: isToxic ? 'toxic' : 'non-toxic',
    confidence,
    riskLevel,
    action,
    toxicityScore: Math.round(toxicProb * 100),
    categories: [
      { name: 'Ujaran Kebencian', score: Math.round(toxicProb * 85 + Math.random() * 10) },
      { name: 'Pelecehan', score: Math.round(toxicProb * 70 + Math.random() * 15) },
      { name: 'Bahasa Ofensif', score: Math.round(toxicProb * 90 + Math.random() * 8) },
      { name: 'Spam', score: Math.round(Math.random() * 30) },
    ],
  };
}

// ─── Info Dataset ─────────────────────────────────────────────

export const datasetInfo = {
  total: dataset.length,
  toxic: dataset.filter(d => d.label === 'toxic').length,
  nonToxic: dataset.filter(d => d.label === 'non-toxic').length,
  toxicPatternCount: toxicPatterns.length,
  nonToxicPatternCount: nonToxicPatterns.length,
};
