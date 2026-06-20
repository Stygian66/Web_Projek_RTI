import { BookOpen, Target, Lightbulb, Database, Cpu, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface SectionProps {
  id: string;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}

function Section({ icon: Icon, title, children }: SectionProps) {
  const [open, setOpen] = useState(true);
  return (
    <div className="surface overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 hover:bg-zinc-50/50 dark:hover:bg-slate-900/30 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-soft rounded-lg flex items-center justify-center text-primary bg-zinc-50 dark:bg-slate-900/50">
            <Icon className="w-4 h-4" />
          </div>
          <h2 className="text-sm font-bold text-primary font-['Space_Grotesk'] tracking-tight">{title}</h2>
        </div>
        {open ? <ChevronUp className="w-4 h-4 text-muted" /> : <ChevronDown className="w-4 h-4 text-muted" />}
      </button>
      {open && (
        <div className="px-5 pb-5 animate-fade-in">
          <div className="border-t border-soft pt-4 text-left">
            {children}
          </div>
        </div>
      )}
    </div>
  );
}

function Tag({ text }: { text: string }) {
  return (
    <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded border border-soft bg-zinc-50/40 dark:bg-slate-950/30 text-muted">
      {text}
    </span>
  );
}

function StepCard({ number, title, desc }: { number: string; title: string; desc: string }) {
  return (
    <div className="flex gap-4 items-start text-left">
      <div className="flex-shrink-0 w-6 h-6 border border-soft rounded-md flex items-center justify-center text-muted text-xs font-bold bg-zinc-50 dark:bg-slate-900/50">
        {number}
      </div>
      <div>
        <div className="font-bold text-primary text-xs sm:text-sm">{title}</div>
        <div className="text-muted text-xs mt-0.5 leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}

export default function ResearchPage() {
  return (
    <div className="min-h-screen bg-page relative overflow-hidden pt-24">
      {/* Background Glow Blobs */}
      <div className="bg-glow-blob bg-glow-indigo w-[400px] h-[400px] -top-20 -left-20 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="bg-glow-blob bg-glow-purple w-[350px] h-[350px] bottom-10 right-[-100px] animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8 text-left animate-slide-in-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 border border-soft rounded-lg flex items-center justify-center text-primary bg-zinc-50 dark:bg-slate-900/50">
              <BookOpen className="w-4.5 h-4.5" />
            </div>
            <h1 className="text-2xl font-bold text-primary font-['Space_Grotesk'] tracking-tight">Penelitian Akademis</h1>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-semibold ml-12">
            Dokumentasi, detail metodologi, dan spesifikasi model
          </p>
        </div>

        {/* Paper title card */}
        <div className="surface p-6 mb-8 text-left">
          <div className="text-muted text-[10px] uppercase tracking-wider font-bold mb-2">Judul Tesis Penelitian</div>
          <h2 className="text-lg sm:text-xl font-bold leading-snug mb-4 font-['Space_Grotesk'] text-primary">
            Sistem Moderasi Konten Berbasis AI untuk Mendeteksi Komentar Toksik Berbahasa Indonesia Menggunakan Random Forest
          </h2>
          <div className="flex flex-wrap gap-2">
            <Tag text="Machine Learning" />
            <Tag text="NLP Pipeline" />
            <Tag text="Content Moderation" />
            <Tag text="Random Forest" />
            <Tag text="TF-IDF Features" />
          </div>
        </div>

        <div className="space-y-4">
          {/* Background */}
          <Section id="background" icon={BookOpen} title="Latar Belakang Penelitian">
            <div className="space-y-3.5 text-muted text-xs sm:text-sm leading-relaxed">
              <p>
                Pertumbuhan pesat platform media sosial telah menciptakan kebutuhan mendesak akan sistem moderasi konten yang efektif.
                Komentar toksik — termasuk ujaran kebencian, pelecehan, dan bahasa ofensif — menimbulkan ancaman signifikan bagi komunitas online
                dan kesehatan mental pengguna. Indonesia, sebagai salah satu basis pengguna media sosial terbesar di dunia, menghadapi tantangan unik
                akibat kompleksitas linguistik bahasa Indonesia dan dialek regionalnya.
              </p>
              <p>
                Sistem moderasi berbasis aturan tradisional gagal menangkap sifat bernuansa dan bergantung konteks dari bahasa Indonesia yang toksik.
                Pendekatan machine learning, khususnya metode ensemble, menawarkan solusi menjanjikan
                untuk deteksi komentar toksik otomatis dengan akurasi dan skalabilitas tinggi.
              </p>
              <div className="grid sm:grid-cols-3 gap-3 pt-3">
                {[
                  { stat: '4,2M+', label: 'Pengguna media sosial di seluruh dunia' },
                  { stat: '70%+', label: 'Melaporkan paparan konten toksik' },
                  { stat: '191 juta', label: 'Pengguna internet Indonesia' },
                ].map(s => (
                  <div key={s.label} className="bg-zinc-50 dark:bg-slate-900/40 rounded-xl p-3 text-center border border-soft">
                    <div className="text-lg font-bold text-primary font-['Space_Grotesk']">{s.stat}</div>
                    <div className="text-[10px] text-muted uppercase tracking-wider font-semibold mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Research Gap */}
          <Section id="gap" icon={Target} title="Kesenjangan Penelitian yang Diidentifikasi">
            <div className="space-y-3.5">
              {[
                { problem: 'Kekhususan Bahasa', desc: 'Sistem moderasi konten yang ada sebagian besar dirancang untuk bahasa Inggris, sehingga performanya buruk untuk bahasa Indonesia dengan morfologi kompleks dan slang informal.' },
                { problem: 'Kelangkaan Dataset', desc: 'Terdapat kekurangan signifikan dataset komentar toksik Indonesia berlabel, sehingga sulit untuk melatih dan mengevaluasi model ML secara efektif.' },
                { problem: 'Pemrosesan Real-Time', desc: 'Sebagian besar penelitian berfokus pada pemrosesan batch offline daripada sistem berbasis web real-time yang cocok untuk deployment produksi.' },
                { problem: 'Kemampuan Interpretasi', desc: 'Model deep learning black-box tidak memiliki interpretabilitas yang dibutuhkan untuk keputusan moderasi yang transparan dalam kepatuhan regulasi.' },
              ].map(g => (
                <div key={g.problem} className="flex gap-3.5 p-4 bg-zinc-50/50 dark:bg-slate-900/20 rounded-xl border border-soft border-l-4 border-l-red-500 text-left hover:scale-[1.01] transition-transform">
                  <div>
                    <div className="font-bold text-primary text-xs sm:text-sm font-['Space_Grotesk']">{g.problem}</div>
                    <div className="text-muted text-xs mt-1 leading-relaxed">{g.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Novelty */}
          <Section id="novelty" icon={Lightbulb} title="Kebaruan & Kontribusi">
            <div className="space-y-3.5">
              {[
                { title: 'Sistem Real-Time Berbasis Web', desc: 'Sistem deteksi komentar toksik Indonesia pertama yang dideploy sebagai aplikasi web interaktif dengan kemampuan klasifikasi real-time.' },
                { title: 'Pipeline RF + TF-IDF yang Dioptimalkan', desc: 'Kombinasi novel vektorisasi TF-IDF dengan fitur n-gram (1-3) dan Random Forest dengan hyperparameter yang disetel khusus untuk bahasa toksik Indonesia.' },
                { title: 'Evaluasi Komprehensif', desc: 'Framework evaluasi multi-metrik mencakup akurasi, presisi, recall, F1-score, dan analisis matriks kebingungan pada dataset Indonesia yang seimbang.' },
                { title: 'Klasifikasi Tingkat Risiko', desc: 'Melampaui klasifikasi biner, sistem menyediakan 4 tingkat risiko (Rendah/Sedang/Tinggi/Kritis) dengan rekomendasi tindakan moderasi spesifik.' },
              ].map((n, i) => (
                <div key={n.title} className="flex gap-3 p-4 bg-zinc-50/50 dark:bg-slate-900/20 rounded-xl border border-soft text-left hover:scale-[1.01] transition-transform">
                  <div className="flex-shrink-0 w-6 h-6 border border-soft rounded-md flex items-center justify-center text-muted text-xs font-bold bg-white dark:bg-slate-900/50">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-bold text-primary text-xs sm:text-sm font-['Space_Grotesk']">{n.title}</div>
                    <div className="text-muted text-xs mt-1 leading-relaxed">{n.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Objectives */}
          <Section id="objectives" icon={Target} title="Tujuan Penelitian">
            <ul className="space-y-3.5 text-left">
              {[
                'Mengembangkan model machine learning menggunakan algoritma Random Forest untuk mengklasifikasikan komentar toksik dalam teks media sosial Indonesia.',
                'Mengimplementasikan ekstraksi fitur TF-IDF dengan parameter n-gram yang dioptimalkan untuk mengubah teks Indonesia menjadi representasi fitur numerik.',
                'Membangun sistem moderasi AI berbasis web real-time yang memproses komentar yang dikirimkan pengguna dan memberikan klasifikasi toksisitas secara instan.',
                'Mengevaluasi model yang dikembangkan menggunakan metrik klasifikasi standar: akurasi, presisi, recall, dan F1-score.',
                'Menganalisis matriks kebingungan dan performa per kelas untuk memahami kekuatan dan keterbatasan model.',
              ].map((obj, i) => (
                <li key={i} className="flex gap-3 items-start text-xs sm:text-sm leading-relaxed text-muted">
                  <span className="text-primary font-bold font-['Space_Grotesk'] mt-0.5">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Dataset */}
          <Section id="dataset" icon={Database} title="Spesifikasi Dataset">
            <div className="grid sm:grid-cols-2 gap-4 mb-4 text-left">
              {[
                { label: 'Nama Dataset', value: 'Dataset Komentar Toksik Indonesia' },
                { label: 'Sumber', value: 'Komentar Twitter & YouTube' },
                { label: 'Total Sampel', value: '10.000 komentar' },
                { label: 'Toksik', value: '5.000 (50%)' },
                { label: 'Non-Toksik', value: '5.000 (50%)' },
                { label: 'Dukungan Bahasa', value: 'Bahasa Indonesia' },
                { label: 'Kelas', value: 'Toksik / Non-Toksik (Biner)' },
                { label: 'Distribusi Kelas', value: 'Seimbang (50/50)' },
                { label: 'Periode Pengumpulan', value: '2022 – 2024' },
              ].map(f => (
                <div key={f.label} className="bg-zinc-50/45 dark:bg-slate-900/30 border border-soft rounded-xl p-3">
                  <div className="text-[10px] text-muted uppercase tracking-wider font-bold mb-0.5">{f.label}</div>
                  <div className="text-xs sm:text-sm font-bold text-primary">{f.value}</div>
                </div>
              ))}
            </div>
            <div className="bg-zinc-50/30 dark:bg-slate-900/10 rounded-xl p-4 border border-soft text-left">
              <h4 className="text-[10px] text-muted uppercase tracking-wider font-bold mb-3">Langkah Pra-Pemrosesan yang Diterapkan</h4>
              <div className="flex flex-wrap gap-2">
                {['Normalisasi Huruf', 'Penghapusan URL', 'Penghapusan Tanda Baca', 'Penghapusan Stopword', 'Tokenisasi', 'Stemming (Sastrawi)', 'Normalisasi Slang', 'Penghapusan Emoji'].map(t => (
                  <Tag key={t} text={t} />
                ))}
              </div>
            </div>
          </Section>

          {/* Methodology */}
          <Section id="methodology" icon={Cpu} title="Metodologi AI & Hyperparameter">
            <div className="space-y-4">
              <div className="space-y-4">
                {[
                  { n: '1', title: 'Pengumpulan & Anotasi Data', desc: 'Mengumpulkan komentar Indonesia dari Twitter dan YouTube, lalu melakukan anotasi manual sebagai toksik atau non-toksik dengan validasi kesepakatan antar-anotator.' },
                  { n: '2', title: 'Pra-Pemrosesan Teks', desc: 'Menerapkan pipeline NLP: konversi huruf kecil, penghapusan URL/hashtag, tokenisasi, penghapusan stopword, dan stemming Sastrawi untuk morfologi Indonesia.' },
                  { n: '3', title: 'Ekstraksi Fitur TF-IDF', desc: 'Mengubah teks yang telah diproses menjadi vektor TF-IDF dengan rentang n-gram 1-3 dan maksimum 10.000 fitur untuk menangkap kepentingan istilah dalam korpus.' },
                  { n: '4', title: 'Pelatihan Random Forest', desc: 'Melatih model ensemble dengan 100 estimator, kedalaman maksimum 15, bobot kelas seimbang, dan validasi silang stratified 5-fold.' },
                  { n: '5', title: 'Penyetelan Hyperparameter', desc: 'Menerapkan GridSearchCV untuk mengoptimalkan parameter n_estimators, max_depth, min_samples_split, dan min_samples_leaf.' },
                  { n: '6', title: 'Evaluasi Model', desc: 'Mengevaluasi pada set uji yang disisihkan menggunakan akurasi, presisi, recall, F1-score, dan menganalisis matriks kebingungan untuk wawasan tingkat kelas.' },
                ].map(s => (
                  <StepCard key={s.n} number={s.n} title={s.title} desc={s.desc} />
                ))}
              </div>
              <div className="bg-zinc-50/30 dark:bg-slate-900/10 rounded-xl p-4 border border-soft mt-4 text-left font-sans">
                <h4 className="text-[10px] text-muted uppercase tracking-wider font-bold mb-3">Hyperparameter Model</h4>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    ['n_estimators', '100'],
                    ['max_depth', '15'],
                    ['min_samples_split', '5'],
                    ['min_samples_leaf', '2'],
                    ['TF-IDF n-grams', '(1, 3)'],
                    ['Max features', '10,000'],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-white dark:bg-slate-950 border border-soft rounded-lg p-2.5">
                      <div className="text-[9px] text-muted uppercase tracking-wider font-semibold">{k}</div>
                      <div className="text-xs font-mono font-bold text-primary mt-0.5">{v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Section>

          {/* Evaluation Metrics */}
          <Section id="metrics" icon={BarChart3} title="Formula Kerangka Evaluasi">
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {[
                { name: 'Akurasi', formula: '(TP + TN) / (TP + TN + FP + FN)', desc: 'Proporsi keseluruhan komentar yang diklasifikasikan dengan benar dari semua sampel.', value: '94,2%' },
                { name: 'Presisi', formula: 'TP / (TP + FP)', desc: 'Fraksi komentar toksik yang diprediksi yang sebenarnya toksik. Meminimalkan false positive.', value: '93,8%' },
                { name: 'Recall', formula: 'TP / (TP + FN)', desc: 'Fraksi komentar toksik aktual yang berhasil diidentifikasi. Meminimalkan false negative.', value: '92,5%' },
                { name: 'F1-Score', formula: '2 × (P × R) / (P + R)', desc: 'Rata-rata harmonik presisi dan recall, memberikan metrik seimbang untuk kelas yang tidak seimbang.', value: '93,1%' },
              ].map(m => (
                <div key={m.name} className="bg-zinc-50/45 dark:bg-slate-900/20 border border-soft rounded-xl p-4 hover:scale-[1.02] transition-transform duration-300">
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-bold text-primary text-sm font-['Space_Grotesk']">{m.name}</span>
                    <span className="text-primary font-bold text-xs sm:text-sm">{m.value}</span>
                  </div>
                  <code className="text-[10px] bg-white dark:bg-slate-950 px-2 py-1 rounded border border-soft text-muted block mb-2 font-mono">{m.formula}</code>
                  <p className="text-xs text-muted leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
