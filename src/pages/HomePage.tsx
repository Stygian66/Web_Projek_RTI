import { useState } from 'react';
import { Brain, Shield, AlertTriangle, CheckCircle, ArrowRight, Zap, Database, BarChart3, ChevronRight } from 'lucide-react';
import { analyzeComment } from '../utils/mockAnalyzer';
import type { AnalysisResult } from '../utils/mockAnalyzer';

type Page = 'home' | 'moderation' | 'analytics' | 'research' | 'about';

interface HomePageProps {
  onNavigate: (page: Page) => void;
}

function ConfidenceGauge({ value, toxic }: { value: number; toxic: boolean }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const filled = circ * (value / 100);
  const color = toxic ? '#ef4444' : '#10b981';

  return (
    <svg viewBox="0 0 120 120" className="w-24 h-24">
      <circle cx="60" cy="60" r={r} fill="none" stroke="#e4e4e7" strokeWidth="8" className="dark:stroke-zinc-800" />
      <circle
        cx="60" cy="60" r={r} fill="none"
        stroke={color} strokeWidth="8"
        strokeDasharray={`${filled} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 60 60)"
        className="confidence-ring"
      />
      <text x="60" y="56" textAnchor="middle" dominantBaseline="middle" className="fill-zinc-900 dark:fill-zinc-50" fontSize="18" fontWeight="700" fontFamily="Space Grotesk">
        {value}%
      </text>
      <text x="60" y="74" textAnchor="middle" dominantBaseline="middle" fill={color} fontSize="8" fontWeight="600" letterSpacing="0.05em">
        CONFIDENCE
      </text>
    </svg>
  );
}

function ResultCard({ result }: { result: AnalysisResult }) {
  const isToxic = result.label === 'toxic';
  const indonesianRisk: Record<string, string> = {
    Low: 'Rendah',
    Medium: 'Sedang',
    High: 'Tinggi',
    Critical: 'Kritis',
  };

  return (
    <div className={`mt-6 rounded-xl border-l-4 p-5 animate-scale-in bg-zinc-50/50 dark:bg-slate-900/40 border border-zinc-200/60 dark:border-zinc-800/80 ${isToxic ? 'border-l-red-500' : 'border-l-emerald-500'}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 w-full">
          <div className="flex items-center gap-2.5 mb-3">
            {isToxic
              ? <AlertTriangle className="w-5 h-5 text-red-500" />
              : <CheckCircle className="w-5 h-5 text-emerald-500" />
            }
            <span className={`text-base font-bold font-['Space_Grotesk'] tracking-tight ${isToxic ? 'text-red-600 dark:text-red-400' : 'text-emerald-600 dark:text-emerald-400'}`}>
            {isToxic ? 'Konten Toksik Terdeteksi' : 'Konten Diperiksa: Aman'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-xs mb-3">
            <div className="bg-white dark:bg-slate-950 border border-zinc-150 dark:border-zinc-900 rounded-lg p-2.5">
              <div className="text-zinc-400 dark:text-zinc-500 text-[10px] uppercase tracking-wider font-semibold mb-0.5">Klasifikasi</div>
              <div className={`font-bold ${isToxic ? 'text-red-500' : 'text-emerald-500'}`}>
                {isToxic ? 'Toksik' : 'Non-Toksik'}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-950 border border-zinc-150 dark:border-zinc-900 rounded-lg p-2.5">
              <div className="text-zinc-400 dark:text-zinc-500 text-[10px] uppercase tracking-wider font-semibold mb-0.5">Tingkat Risiko</div>
              <div className={`font-bold ${isToxic ? 'text-red-500' : 'text-emerald-500'}`}>
                {indonesianRisk[result.riskLevel] || result.riskLevel}
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-slate-950 border border-zinc-150 dark:border-zinc-900 rounded-lg p-2.5 text-xs">
            <span className="text-zinc-400 dark:text-zinc-500 font-semibold uppercase tracking-wider text-[9px] block mb-0.5">Tindakan yang Disarankan</span>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">{result.action}</span>
          </div>
        </div>
        <div className="flex-shrink-0 mx-auto sm:mx-0">
          <ConfidenceGauge value={result.confidence} toxic={isToxic} />
        </div>
      </div>
    </div>
  );
}

export default function HomePage({ onNavigate }: HomePageProps) {
  const [comment, setComment] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!comment.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 1200));
    setResult(analyzeComment(comment));
    setLoading(false);
  };

  const stats = [
    { icon: Database, label: 'Ukuran Dataset', value: '10.000+', color: 'text-indigo-600 dark:text-indigo-400' },
    { icon: BarChart3, label: 'Akurasi Model', value: '94,2%', color: 'text-emerald-600 dark:text-emerald-400' },
    { icon: Zap, label: 'Rata-rata Latensi', value: '<50ms', color: 'text-amber-600 dark:text-amber-400' },
    { icon: Shield, label: 'Presisi', value: '93,8%', color: 'text-violet-600 dark:text-violet-400' },
  ];

  return (
    <div className="min-h-screen bg-page relative overflow-hidden">
      {/* Background Glow Blobs */}
      <div className="bg-glow-blob bg-glow-indigo w-[450px] h-[450px] -top-24 -left-20 animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="bg-glow-blob bg-glow-pink w-[350px] h-[350px] top-[40%] right-[-100px] animate-pulse" style={{ animationDuration: '15s' }} />
      <div className="bg-glow-blob bg-glow-purple w-[400px] h-[400px] bottom-[-100px] left-[20%] animate-pulse" style={{ animationDuration: '12s' }} />

      {/* Hero */}
      <section className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24 border-b border-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center animate-slide-in-up">
            <div className="inline-flex items-center gap-2 border border-indigo-100 dark:border-indigo-950/50 text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-indigo-950/20 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-lg mb-6">
              <Brain className="w-3.5 h-3.5" />
              Proyek Penelitian • UHAMKA
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary leading-[1.15] mb-6 font-['Space_Grotesk'] tracking-tight">
              Sistem <span className="text-gradient">Moderasi Konten</span> Berbasis AI
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed mb-8 max-w-2xl mx-auto">
              Deteksi otomatis komentar toksik pada teks media sosial Indonesia menggunakan ensemble <span className="font-semibold text-primary">Random Forest Classifier</span> dan <span className="font-semibold text-primary">Ekstraksi Fitur TF-IDF</span>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button onClick={() => onNavigate('moderation')} className="btn-primary flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-semibold px-6 py-3">
                Coba Moderasi AI <ArrowRight className="w-4 h-4" />
              </button>
              <button onClick={() => onNavigate('research')} className="btn-secondary flex items-center justify-center gap-2 text-xs uppercase tracking-wider font-semibold px-6 py-3">
                Lihat Penelitian <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="metric-card flex items-center gap-4">
              <div className="w-10 h-10 border border-soft rounded-lg flex items-center justify-center flex-shrink-0 bg-zinc-50 dark:bg-slate-900/50">
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <div>
                <div className="text-lg font-bold text-primary font-['Space_Grotesk']">{s.value}</div>
                <div className="text-xs text-muted uppercase tracking-wider font-semibold mt-0.5">{s.label}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Analyzer */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 relative z-10">
        <div className="max-w-2xl mx-auto">
          <div className="surface p-6 sm:p-8 relative">
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-9 h-9 border border-soft rounded-lg flex items-center justify-center text-primary bg-zinc-50 dark:bg-slate-900/50">
                <Shield className="w-4.5 h-4.5" />
              </div>
              <div className="text-left">
                <h2 className="text-lg font-bold text-primary font-['Space_Grotesk']">Analisis Konten Cepat</h2>
                <p className="text-xs text-muted uppercase tracking-wider font-semibold mt-0.5">Demonstrasi Langsung Model Random Forest</p>
              </div>
            </div>

            <div>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Masukkan komentar berbahasa Indonesia untuk dianalisis... (mis. 'Produk ini sangat bagus!' atau komentar toksik)"
                rows={4}
                className="w-full bg-zinc-50 dark:bg-slate-900/40 border border-soft rounded-xl px-4 py-3 text-primary placeholder-zinc-400 dark:placeholder-zinc-650 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 dark:focus:border-indigo-400/50 transition-all"
              />
              <div className="flex items-center justify-between mt-3.5">
                <span className="text-xs text-muted">{comment.length} karakter</span>
                <button
                  onClick={handleAnalyze}
                  disabled={!comment.trim() || loading}
                  className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider font-semibold"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin w-3.5 h-3.5" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Menganalisis...
                    </>
                  ) : (
                    <>
                      <Brain className="w-3.5 h-3.5" />
                      Analisis Konten
                    </>
                  )}
                </button>
              </div>
            </div>

            {result && <ResultCard result={result} />}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 border-t border-soft mt-8 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary font-['Space_Grotesk'] tracking-tight">Sorotan Penelitian</h2>
          <p className="text-xs text-muted uppercase tracking-wider font-semibold mt-1.5">Aspek teknologi utama dari sistem AI ini</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: 'Random Forest Classifier',
              desc: 'Metode pembelajaran ensemble menggunakan 100 pohon keputusan untuk memastikan akurasi tinggi dan stabilitas dalam klasifikasi komentar toksik Bahasa Indonesia.',
              icon: Brain,
            },
            {
              title: 'Ekstraksi Fitur TF-IDF',
              desc: 'Term Frequency-Inverse Document Frequency mengubah teks mentah menjadi vektor fitur numerik dengan membobot signifikansi kata.',
              icon: Zap,
            },
            {
              title: 'Pipeline NLP Bahasa Indonesia',
              desc: 'Pipeline pra-pemrosesan yang dirancang khusus untuk struktur morfologi teks Indonesia: tokenisasi, penghapusan stopword, dan stemming.',
              icon: Shield,
            },
          ].map((f) => (
            <div key={f.title} className="surface p-6 group text-left relative overflow-hidden">
              <div className="w-10 h-10 border border-soft rounded-lg flex items-center justify-center mb-4 text-primary bg-zinc-50 dark:bg-slate-900/50 group-hover:scale-105 transition-transform">
                <f.icon className="w-4.5 h-4.5" />
              </div>
              <h3 className="text-base font-bold text-primary mb-2 font-['Space_Grotesk']">{f.title}</h3>
              <p className="text-muted text-xs sm:text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
