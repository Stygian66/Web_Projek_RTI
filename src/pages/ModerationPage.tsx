import { useState } from 'react';
import { Brain, AlertTriangle, CheckCircle, Shield, Info, Loader2 } from 'lucide-react';
import { analyzeComment } from '../utils/mockAnalyzer';
import type { AnalysisResult } from '../utils/mockAnalyzer';

function ConfidenceRing({ value, toxic }: { value: number; toxic: boolean }) {
  const r = 70;
  const circ = 2 * Math.PI * r;
  const filled = circ * (value / 100);
  const color = toxic ? '#ef4444' : '#10b981';

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 160 160" className="w-36 h-36">
        <circle cx="80" cy="80" r={r} fill="none" stroke="#e4e4e7" strokeWidth="8" className="dark:stroke-zinc-800" />
        <circle
          cx="80" cy="80" r={r} fill="none"
          stroke={color} strokeWidth="8"
          strokeDasharray={`${filled} ${circ}`}
          strokeLinecap="round"
          transform="rotate(-90 80 80)"
          className="confidence-ring"
          style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
        />
        <text x="80" y="72" textAnchor="middle" dominantBaseline="middle" fontSize="24" fontWeight="700" fontFamily="Space Grotesk" className="fill-zinc-900 dark:fill-zinc-50">
          {value}%
        </text>
        <text x="80" y="94" textAnchor="middle" dominantBaseline="middle" fontSize="9" fontWeight="600" fill={color} letterSpacing="0.05em">
          CONFIDENCE
        </text>
      </svg>
      <div className={`text-xs font-bold uppercase tracking-wider mt-2 px-2.5 py-1 rounded-md border ${toxic ? 'text-red-500 bg-red-50/50 border-red-200/50 dark:bg-red-950/20 dark:border-red-900/30' : 'text-emerald-500 bg-emerald-50/50 border-emerald-200/50 dark:bg-emerald-950/20 dark:border-emerald-900/30'}`}>
        {toxic ? 'Konten Toksik' : 'Konten Aman'}
      </div>
    </div>
  );
}

function CategoryBar({ name, score, toxic }: { name: string; score: number; toxic: boolean }) {
  const color = toxic && score > 50 
    ? 'bg-gradient-to-r from-red-500 to-rose-600' 
    : 'bg-gradient-to-r from-indigo-500 to-violet-600 dark:from-indigo-400 dark:to-violet-500';
  return (
    <div>
      <div className="flex justify-between text-xs font-medium mb-1">
        <span className="text-zinc-500 dark:text-zinc-400">{name}</span>
        <span className="font-bold text-zinc-700 dark:text-zinc-300">{score}%</span>
      </div>
      <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full ${color} rounded-full transition-all duration-700`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

const EXAMPLE_COMMENTS = [
  { label: 'Aman (Indonesia)', text: 'Produk ini sangat bagus dan membantu sekali, terima kasih!' },
  { label: 'Toksik (Indonesia)', text: 'Orang ini sangat bodoh dan goblok, tidak berguna sama sekali!' },
  { label: 'Aman (Inggris)', text: 'This is an amazing product, I love how helpful and well-designed it is.' },
  { label: 'Toksik (Inggris)', text: 'You stupid idiot, go die in a hole you worthless garbage person!' },
];

export default function ModerationPage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise(r => setTimeout(r, 1400));
    const res = analyzeComment(text);
    setResult(res);
    setLoading(false);
  };

  const handleExample = (t: string) => {
    setText(t);
    setResult(null);
  };

  const riskColors: Record<string, string> = {
    Low: 'text-emerald-600 bg-emerald-50/50 dark:text-emerald-400 dark:bg-emerald-950/20 border-emerald-200/50 dark:border-emerald-900/30',
    Medium: 'text-amber-605 bg-amber-50/50 dark:text-amber-400 dark:bg-amber-950/20 border-amber-200/50 dark:border-amber-900/30',
    High: 'text-orange-600 bg-orange-50/50 dark:text-orange-400 dark:bg-orange-950/20 border-orange-200/50 dark:border-orange-900/30',
    Critical: 'text-red-600 bg-red-50/50 dark:text-red-400 dark:bg-red-950/20 border-red-200/50 dark:border-red-900/30',
  };

  const indonesianRisk: Record<string, string> = {
    Low: 'Rendah',
    Medium: 'Sedang',
    High: 'Tinggi',
    Critical: 'Kritis',
  };

  return (
    <div className="min-h-screen bg-page relative overflow-hidden pt-24">
      {/* Background Glow Blobs */}
      <div className="bg-glow-blob bg-glow-indigo w-[400px] h-[400px] -top-20 -left-20 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="bg-glow-blob bg-glow-purple w-[350px] h-[350px] bottom-10 right-[-100px] animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8 text-left animate-slide-in-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 border border-soft rounded-lg flex items-center justify-center text-primary bg-zinc-50 dark:bg-slate-900/50">
              <Brain className="w-4.5 h-4.5" />
            </div>
            <h1 className="text-2xl font-bold text-primary font-['Space_Grotesk'] tracking-tight">Konsol Moderasi AI</h1>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-semibold ml-12">
            Deteksi toksisitas real-time menggunakan TF-IDF + Random Forest Classifier
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Input Panel */}
          <div className="lg:col-span-3 space-y-5">
            <div className="surface p-5 sm:p-6">
              <h2 className="text-sm font-bold text-primary mb-4 flex items-center gap-2 font-['Space_Grotesk']">
                <Shield className="w-4 h-4 text-zinc-500" />
                Input Konten
              </h2>
              <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Masukkan teks Indonesia atau Inggris untuk dianalisis kadar toksisitasnya..."
                rows={7}
                className="w-full bg-zinc-50 dark:bg-slate-900/40 border border-soft rounded-xl px-4 py-3 text-sm text-primary placeholder-zinc-400 dark:placeholder-zinc-650 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 dark:focus:border-indigo-400/50 transition-all"
              />
              <div className="flex items-center justify-between mt-4">
                <div className="flex items-center gap-1.5 text-xs text-muted">
                  <Info className="w-3.5 h-3.5" />
                  {text.length} karakter
                </div>
                <button
                  onClick={handleAnalyze}
                  disabled={!text.trim() || loading}
                  className="btn-primary text-xs py-2.5 px-5 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider font-semibold"
                >
                  {loading ? (
                    <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Menganalisis...</>
                  ) : (
                    <><Brain className="w-3.5 h-3.5" /> Analisis Konten</>
                  )}
                </button>
              </div>
            </div>

            {/* Example comments */}
            <div className="surface p-5 sm:p-6">
              <h2 className="text-xs uppercase tracking-wider font-bold text-muted mb-4 text-left">Contoh Cepat</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {EXAMPLE_COMMENTS.map((ex) => (
                  <button
                    key={ex.label}
                    onClick={() => handleExample(ex.text)}
                    className="text-left p-3.5 rounded-xl border border-soft bg-zinc-50/50 dark:bg-slate-950/20 hover:border-indigo-500/30 dark:hover:border-indigo-400/30 hover:bg-zinc-100/30 dark:hover:bg-slate-900/30 transition-all group"
                  >
                    <div className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1">{ex.label}</div>
                    <div className="text-xs text-muted group-hover:text-primary transition-colors line-clamp-2">{ex.text}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Model info */}
            <div className="surface p-5 sm:p-6">
              <h3 className="text-xs uppercase tracking-wider font-bold text-muted mb-4 text-left">Arsitektur Model</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                {[
                  ['Algoritma', 'Random Forest'],
                  ['Vektorizer', 'TF-IDF'],
                  ['Estimator', '100 Pohon'],
                  ['Kedalaman Maks', '15'],
                  ['Dukungan Bahasa', 'Indonesia + Inggris'],
                  ['Data Latih', '8.000 sampel'],
                ].map(([k, v]) => (
                  <div key={k} className="bg-zinc-50 dark:bg-slate-955 border border-soft rounded-lg px-3 py-2">
                    <div className="text-muted text-[10px] uppercase tracking-wider font-semibold">{k}</div>
                    <div className="font-bold text-primary mt-0.5">{v}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Result Panel */}
          <div className="lg:col-span-2 space-y-5">
            {!result && !loading && (
              <div className="surface p-8 flex flex-col items-center justify-center text-center h-64">
                <div className="w-12 h-12 border border-soft rounded-xl flex items-center justify-center mb-4 text-muted bg-zinc-50 dark:bg-slate-900/50">
                  <Brain className="w-6 h-6" />
                </div>
                <p className="text-muted text-xs uppercase tracking-wider font-semibold">
                  Menunggu Input
                </p>
                <p className="text-muted text-xs mt-1.5 max-w-[200px]">
                  Kirim teks komentar untuk memulai evaluasi AI secara langsung.
                </p>
              </div>
            )}

            {loading && (
              <div className="surface p-8 flex flex-col items-center justify-center h-64">
                <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-4" />
                <p className="text-muted text-xs uppercase tracking-wider font-bold">Menganalisis...</p>
                <p className="text-muted text-[10px] mt-1 uppercase tracking-wider font-semibold">Menjalankan Pipeline TF-IDF + Random Forest</p>
              </div>
            )}

            {result && (
              <div className="space-y-4 animate-scale-in">
                {/* Main result */}
                <div className={`surface border-l-4 p-5 sm:p-6 ${result.label === 'toxic' ? 'border-l-red-500' : 'border-l-emerald-500'}`}>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      {result.label === 'toxic'
                        ? <AlertTriangle className="w-4.5 h-4.5 text-red-500" />
                        : <CheckCircle className="w-4.5 h-4.5 text-emerald-500" />
                      }
                      <span className="font-bold text-primary font-['Space_Grotesk'] tracking-tight">Output Analisis</span>
                    </div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${riskColors[result.riskLevel]}`}>
                      Risiko {indonesianRisk[result.riskLevel] || result.riskLevel}
                    </span>
                  </div>
                  <div className="flex justify-center mb-5">
                    <ConfidenceRing value={result.confidence} toxic={result.label === 'toxic'} />
                  </div>
                  <div className="bg-zinc-50 dark:bg-slate-950 border border-soft rounded-xl p-3.5 text-xs">
                    <div className="text-muted text-[9px] uppercase tracking-wider font-semibold mb-0.5">Tindakan Moderasi yang Direkomendasikan</div>
                    <div className="font-medium text-primary">{result.action}</div>
                  </div>
                </div>

                {/* Category breakdown */}
                <div className="surface p-5 sm:p-6">
                  <h3 className="text-xs uppercase tracking-wider font-bold text-muted mb-4 text-left">Kategori Toksisitas</h3>
                  <div className="space-y-3.5">
                    {result.categories.map(cat => (
                      <CategoryBar key={cat.name} name={cat.name} score={cat.score} toxic={result.label === 'toxic'} />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
