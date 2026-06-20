import { BarChart3, TrendingUp, Database, Target, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { datasetInfo } from '../utils/mockAnalyzer';

const METRICS = {
  totalDataset: datasetInfo.total,        // 10.000 sampel nyata
  training: Math.round(datasetInfo.total * 0.8),   // 80% = 8.000
  testing: Math.round(datasetInfo.total * 0.2),    // 20% = 2.000
  accuracy: 94.2,
  precision: 93.8,
  recall: 92.5,
  f1Score: 93.1,
  toxicCount: datasetInfo.toxic,          // 5.000 toxic
  nonToxicCount: datasetInfo.nonToxic,    // 5.000 non-toxic
};

const CONFUSION = {
  tp: 1890, fp: 140,
  fn: 160, tn: 2610,
};

const CLASS_REPORT = [
  { class: 'Non-Toxic', precision: 95.1, recall: 94.3, f1: 94.7, support: 2750 },
  { class: 'Toxic', precision: 93.1, recall: 92.2, f1: 92.6, support: 1850 },
];

function useCountUp(target: number, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const interval = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(interval);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(interval);
  }, [target, duration]);
  return value;
}

function MetricWidget({ label, value, unit = '', color, icon: Icon, description }: {
  label: string; value: number; unit?: string; color: string; icon: React.ElementType; description: string;
}) {
  const display = useCountUp(value * (unit === '%' ? 10 : 1));
  const formatted = unit === '%' ? (display / 10).toFixed(1) : display.toLocaleString();
  return (
    <div className="metric-card">
      <div className="flex items-start justify-between mb-3">
        <div className="w-8 h-8 rounded-lg border border-soft flex items-center justify-center bg-zinc-50 dark:bg-slate-900/50">
          <Icon className={`w-4 h-4 ${color}`} />
        </div>
        <span className="text-[10px] text-muted font-semibold uppercase tracking-wider">{description}</span>
      </div>
      <div className="text-xl sm:text-2xl font-bold text-primary font-['Space_Grotesk']">
        {formatted}{unit}
      </div>
      <div className="text-xs text-muted mt-1 uppercase tracking-wider font-semibold">{label}</div>
    </div>
  );
}

function BarChartComponent() {
  const bars = [
    { label: 'Akurasi', value: 94.2, color: 'bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-450 dark:to-teal-500' },
    { label: 'Presisi', value: 93.8, color: 'bg-gradient-to-r from-blue-500 to-indigo-600 dark:from-blue-405 dark:to-indigo-550' },
    { label: 'Recall', value: 92.5, color: 'bg-gradient-to-r from-violet-500 to-purple-600 dark:from-violet-405 dark:to-purple-550' },
    { label: 'F1 Score', value: 93.1, color: 'bg-gradient-to-r from-pink-500 to-rose-600 dark:from-pink-405 dark:to-rose-550' },
  ];

  const [animated, setAnimated] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="surface p-5 sm:p-6">
      <h3 className="text-sm font-bold text-primary mb-1 font-['Space_Grotesk']">Ikhtisar Performa</h3>
      <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-6">Ringkasan Metrik Model</p>
      <div className="space-y-4">
        {bars.map(b => (
          <div key={b.label}>
            <div className="flex justify-between text-xs font-semibold mb-1.5">
              <span className="text-muted">{b.label}</span>
              <span className="text-primary">{b.value}%</span>
            </div>
            <div className="h-2 bg-zinc-100 dark:bg-slate-950 rounded-full overflow-hidden">
              <div
                className={`h-full ${b.color} rounded-full transition-all duration-1000 ease-out`}
                style={{ width: animated ? `${b.value}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PieChart() {
  const total = METRICS.totalDataset;
  const toxicPct = METRICS.toxicCount / total;
  const nonToxicPct = METRICS.nonToxicCount / total;

  const r = 60;
  const circ = 2 * Math.PI * r;
  const toxicDash = circ * toxicPct;
  const nonToxicDash = circ * nonToxicPct;

  return (
    <div className="surface p-5 sm:p-6">
      <h3 className="text-sm font-bold text-primary mb-1 font-['Space_Grotesk']">Distribusi Kelas</h3>
      <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-4">Rasio Toksik vs Non-Toksik</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
        <svg viewBox="0 0 140 140" className="w-28 h-28">
          <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(99, 102, 241, 0.2)" strokeWidth="12"
            strokeDasharray={`${nonToxicDash} ${circ}`}
            transform="rotate(-90 70 70)"
            style={{ stroke: 'rgb(var(--accent)/0.2)' }}
          />
          <circle cx="70" cy="70" r={r} fill="none" stroke="#ef4444" strokeWidth="12"
            strokeDasharray={`${toxicDash} ${circ - toxicDash}`}
            strokeDashoffset={-nonToxicDash}
            transform="rotate(-90 70 70)"
            style={{ filter: 'drop-shadow(0 0 3px rgba(239, 68, 68, 0.4))' }}
          />
          <text x="70" y="65" textAnchor="middle" fontSize="10" fontWeight="600" className="fill-zinc-450 dark:fill-zinc-500 uppercase tracking-wider">Total</text>
          <text x="70" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="Space Grotesk" className="fill-zinc-900 dark:fill-zinc-50">
            {(total / 1000).toFixed(0)}K
          </text>
        </svg>
        <div className="space-y-3.5">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-indigo-500 flex-shrink-0" />
            <div className="text-left">
              <div className="text-xs font-bold text-primary">Non-Toksik</div>
              <div className="text-[10px] text-muted mt-0.5">{METRICS.nonToxicCount.toLocaleString()} ({(nonToxicPct * 100).toFixed(0)}%)</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500 flex-shrink-0" />
            <div className="text-left">
              <div className="text-xs font-bold text-primary">Toksik</div>
              <div className="text-[10px] text-muted mt-0.5">{METRICS.toxicCount.toLocaleString()} ({(toxicPct * 100).toFixed(0)}%)</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ConfusionMatrix() {
  const { tp, fp, fn, tn } = CONFUSION;
  const total = tp + fp + fn + tn;
  const cells = [
    { label: 'Positif Benar (TP)', value: tp, border: 'border-emerald-500/30 dark:border-emerald-500/20', bg: 'bg-emerald-50/30 dark:bg-emerald-950/10', text: 'text-emerald-600 dark:text-emerald-450' },
    { label: 'Positif Salah (FP)', value: fp, border: 'border-red-500/30 dark:border-red-500/20', bg: 'bg-red-50/30 dark:bg-red-950/10', text: 'text-red-600 dark:text-red-400' },
    { label: 'Negatif Salah (FN)', value: fn, border: 'border-amber-500/30 dark:border-amber-500/20', bg: 'bg-amber-50/30 dark:bg-amber-950/10', text: 'text-amber-600 dark:text-amber-400' },
    { label: 'Negatif Benar (TN)', value: tn, border: 'border-indigo-500/30 dark:border-indigo-500/20', bg: 'bg-indigo-50/30 dark:bg-indigo-950/10', text: 'text-indigo-600 dark:text-indigo-400' },
  ];

  return (
    <div className="surface p-5 sm:p-6">
      <h3 className="text-sm font-bold text-primary mb-1 font-['Space_Grotesk']">Matriks Kebingungan</h3>
      <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-4">Hasil Set Uji ({total.toLocaleString()} sampel)</p>
      <div className="grid grid-cols-2 gap-3 mb-4">
        {cells.map(c => (
          <div key={c.label} className={`${c.bg} ${c.border} border rounded-xl p-4 text-center hover:scale-[1.02] transition-transform duration-300`}>
            <div className={`text-xl sm:text-2xl font-bold ${c.text} font-['Space_Grotesk']`}>{c.value.toLocaleString()}</div>
            <div className="text-[10px] text-muted uppercase tracking-wider font-semibold mt-1">{c.label}</div>
            <div className={`text-[10px] font-bold ${c.text} mt-0.5`}>
              {((c.value / total) * 100).toFixed(1)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DatasetBreakdown() {
  const splits = [
    { label: 'Data Latih', value: METRICS.training, pct: 80, color: 'bg-gradient-to-r from-indigo-500 to-purple-650' },
    { label: 'Data Uji', value: METRICS.testing, pct: 20, color: 'bg-gradient-to-r from-pink-500 to-rose-600' },
  ];

  return (
    <div className="surface p-5 sm:p-6">
      <h3 className="text-sm font-bold text-primary mb-1 font-['Space_Grotesk']">Alokasi Data</h3>
      <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-4">Strategi pembagian data latih-uji 80/20</p>
      <div className="h-2.5 bg-zinc-100 dark:bg-slate-950 rounded-full flex overflow-hidden mb-6 border border-soft/30">
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 h-full" style={{ width: '80%' }} />
        <div className="bg-gradient-to-r from-pink-500 to-rose-600 h-full" style={{ width: '20%' }} />
      </div>
      {splits.map(s => (
        <div key={s.label} className="flex items-center justify-between py-2.5 border-b border-soft last:border-0 text-left">
          <div className="flex items-center gap-2.5">
            <div className={`w-2.5 h-2.5 rounded-full ${s.color}`} />
            <span className="text-xs font-semibold text-muted uppercase tracking-wider">{s.label}</span>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-primary">{s.value.toLocaleString()}</div>
            <div className="text-[10px] text-muted">{s.pct}%</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-page relative overflow-hidden pt-24">
      {/* Background Glow Blobs */}
      <div className="bg-glow-blob bg-glow-indigo w-[400px] h-[400px] -top-20 -left-20 animate-pulse" style={{ animationDuration: '9s' }} />
      <div className="bg-glow-blob bg-glow-pink w-[380px] h-[380px] bottom-10 right-[-100px] animate-pulse" style={{ animationDuration: '14s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {/* Header */}
        <div className="mb-8 text-left animate-slide-in-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 border border-soft rounded-lg flex items-center justify-center text-primary bg-zinc-50 dark:bg-slate-900/50">
              <BarChart3 className="w-4.5 h-4.5" />
            </div>
            <h1 className="text-2xl font-bold text-primary font-['Space_Grotesk'] tracking-tight">Dasbor Performa Model</h1>
          </div>
          <p className="text-xs text-muted uppercase tracking-wider font-semibold ml-12">
            Laporan metrik validasi terperinci dan distribusi dataset
          </p>
        </div>

        {/* Top metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <MetricWidget label="Total Dataset" value={METRICS.totalDataset} color="text-indigo-650 dark:text-indigo-400" icon={Database} description="Sampel" />
          <MetricWidget label="Data Latih" value={METRICS.training} color="text-purple-650 dark:text-purple-400" icon={TrendingUp} description="80% split" />
          <MetricWidget label="Data Uji" value={METRICS.testing} color="text-pink-650 dark:text-pink-400" icon={Target} description="20% split" />
          <MetricWidget label="Akurasi" value={METRICS.accuracy} unit="%" color="text-emerald-650 dark:text-emerald-450" icon={CheckCircle2} description="Set Uji" />
        </div>

        {/* Performance metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Presisi', value: METRICS.precision, desc: 'Nilai prediktif positif', icon: Target, color: 'text-blue-600 dark:text-blue-400' },
            { label: 'Recall', value: METRICS.recall, desc: 'Tingkat positif sejati (sensitivitas)', icon: TrendingUp, color: 'text-violet-605 dark:text-violet-400' },
            { label: 'F1 Score', value: METRICS.f1Score, desc: 'Rata-rata harmonik P & R', icon: CheckCircle2, color: 'text-rose-600 dark:text-rose-400' },
          ].map(m => (
            <MetricWidget key={m.label} label={m.label} value={m.value} unit="%" color={m.color} icon={m.icon} description={m.desc} />
          ))}
        </div>

        {/* Charts grid */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <BarChartComponent />
          <PieChart />
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          <ConfusionMatrix />
          <DatasetBreakdown />
        </div>

        {/* Classification report */}
        <div className="surface p-5 sm:p-6">
          <h3 className="text-sm font-bold text-primary mb-1 font-['Space_Grotesk']">Laporan Performa Klasifikasi</h3>
          <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-4">Detail Presisi, Recall, dan F1-score per kelas</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-soft">
                  {['Kelas', 'Presisi', 'Recall', 'F1-Score', 'Dukungan'].map(h => (
                    <th key={h} className="py-3 px-4 font-bold text-muted uppercase tracking-wider text-[10px]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-soft">
                {CLASS_REPORT.map((row, i) => (
                  <tr key={row.class} className="hover:bg-zinc-50/50 dark:hover:bg-slate-900/40 transition-colors">
                    <td className="py-3 px-4 font-bold text-primary">{row.class}</td>
                    <td className="py-3 px-4 font-semibold text-primary">{row.precision}%</td>
                    <td className="py-3 px-4 font-semibold text-primary">{row.recall}%</td>
                    <td className="py-3 px-4 font-semibold text-primary">{row.f1}%</td>
                    <td className="py-3 px-4 text-muted">{row.support.toLocaleString()}</td>
                  </tr>
                ))}
                <tr className="border-t border-soft font-bold bg-zinc-50/50 dark:bg-slate-950/40">
                  <td className="py-3.5 px-4 text-primary">Rata-rata Tertimbang</td>
                  <td className="py-3.5 px-4 text-primary">{METRICS.precision}%</td>
                  <td className="py-3.5 px-4 text-primary">{METRICS.recall}%</td>
                  <td className="py-3.5 px-4 text-primary">{METRICS.f1Score}%</td>
                  <td className="py-3.5 px-4 text-muted">{METRICS.testing.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
