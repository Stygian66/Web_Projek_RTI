import { Users, GraduationCap, Mail, Brain, Building2, Award } from 'lucide-react';

const TEAM = [
  {
    name: 'Ammar Hafizh Baihaqi',
    role: 'Full-Stack Developer',
    nim: '2303015092',
    avatar: 'AH',
    bio: 'Mengembangkan antarmuka moderasi berbasis web menggunakan React dan TypeScript. Membangun integrasi API real-time dan desain dasbor responsif.',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'REST API'],
    email: 'ammarhafizhbaihaqi05@gmail.com',
    color: 'from-amber-500 to-orange-600',
  },
  {
    name: 'Muhan Bintang Pradana',
    role: 'Data Scientist & Analis',
    nim: '2303015064',
    avatar: 'MB',
    bio: 'Ahli dalam pengumpulan data, pra-pemrosesan, dan analisis statistik. Memimpin proses anotasi dataset Indonesia dan mengelola pipeline data penelitian.',
    skills: ['Analisis Data', 'Statistik', 'Pandas', 'Visualisasi Data'],
    email: 'muhanbintang@gmail.com',
    color: 'from-emerald-500 to-emerald-700',
  },
];

const SUPERVISORS = [
  {
    name: 'Dr. Ir. Mohammad Givi Efgivia, M.Kom.',
    role: 'Pembimbing Penelitian',
    dept: 'Teknik Informatika',
    initial: 'MG',
    color: 'from-gray-650 to-gray-800',
  },
];

function MemberCard({ member }: { member: typeof TEAM[0] }) {
  return (
    <div className="surface overflow-hidden transition-all duration-300 group hover:-translate-y-1">
      <div className={`h-2 bg-gradient-to-r ${member.color}`} />
      <div className="p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className={`w-14 h-14 bg-gradient-to-br ${member.color} rounded-2xl flex items-center justify-center text-white text-lg font-bold flex-shrink-0 shadow-md group-hover:scale-105 transition-all`}>
            {member.avatar}
          </div>
          <div className="text-left">
            <h3 className="font-bold text-primary font-['Space_Grotesk'] leading-tight">{member.name}</h3>
            <div className="text-xs text-indigo-600 dark:text-indigo-400 font-bold mt-1 uppercase tracking-wide">{member.role}</div>
            <div className="text-[10px] text-muted font-semibold mt-0.5">NIM: {member.nim}</div>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-muted leading-relaxed mb-4 text-left">{member.bio}</p>
        <div className="flex flex-wrap gap-1.5 mb-4 justify-start">
          {member.skills.map(s => (
            <span key={s} className="text-[10px] font-bold uppercase tracking-wider bg-zinc-50 dark:bg-slate-950 border border-soft text-muted px-2 py-0.5 rounded-md">{s}</span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted border-t border-soft/50 pt-3 text-left">
          <Mail className="w-3.5 h-3.5 text-indigo-500" />
          <span className="truncate">{member.email}</span>
        </div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-page relative overflow-hidden pt-24">
      {/* Background Glow Blobs */}
      <div className="bg-glow-blob bg-glow-indigo w-[400px] h-[400px] -top-20 -left-20 animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="bg-glow-blob bg-glow-purple w-[350px] h-[350px] bottom-10 right-[-100px] animate-pulse" style={{ animationDuration: '12s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        {/* Header */}
        <div className="mb-10 text-left animate-slide-in-up">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-650 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-primary font-['Space_Grotesk']">Tentang Tim</h1>
          </div>
          <p className="text-muted ml-14">Kenali para peneliti di balik proyek ini</p>
        </div>

        {/* University card */}
        <div className="bg-gradient-to-br from-indigo-950 to-slate-950 rounded-3xl p-8 text-white mb-8 relative overflow-hidden border border-indigo-500/20 shadow-xl">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/5 rounded-full" />
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-white/5 rounded-full" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Building2 className="w-9 h-9 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h2 className="text-2xl font-bold mb-1 font-['Space_Grotesk']">Universitas Muhammadiyah Prof. DR. HAMKA</h2>
              <p className="text-indigo-200 text-sm">Fakultas Teknologi Industri dan Informatika Uhamka · Teknik Informatika</p>
              <div className="flex flex-wrap gap-3 mt-4">
                {[
                  { icon: GraduationCap, text: 'S1 Teknik Informatika' },
                  { icon: Brain, text: 'Lab Riset AI' },
                  { icon: Award, text: 'Tugas Akhir 2026' },
                ].map(item => (
                  <div key={item.text} className="flex items-center gap-1.5 bg-white/10 rounded-lg px-3 py-1.5 text-sm">
                    <item.icon className="w-3.5 h-3.5 text-indigo-200" />
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Project info */}
        <div className="grid sm:grid-cols-3 gap-4 mb-10 text-left">
          {[
            { label: 'Judul Proyek', value: 'Moderasi Konten Berbasis AI Menggunakan Random Forest', color: 'border-l-indigo-500' },
            { label: 'Tahun Pengajuan', value: 'Tahun Akademik 2025 / 2026', color: 'border-l-emerald-500' },
            { label: 'Kategori Penelitian', value: 'Pemrosesan Bahasa Alami · Machine Learning', color: 'border-l-pink-500' },
          ].map(p => (
            <div key={p.label} className={`surface border-l-4 ${p.color} p-4`}>
              <div className="text-xs text-muted mb-1">{p.label}</div>
              <div className="text-sm font-semibold text-primary">{p.value}</div>
            </div>
          ))}
        </div>

        {/* Team members */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary mb-5 font-['Space_Grotesk'] flex items-center gap-2 text-left">
            <Users className="w-5 h-5 text-indigo-500" /> Tim Penelitian
          </h2>
          <div className="grid md:grid-cols-2 gap-5 max-w-4xl">
            {TEAM.map(m => <MemberCard key={m.name} member={m} />)}
          </div>
        </div>

        {/* Supervisors */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-primary mb-5 font-['Space_Grotesk'] flex items-center gap-2 text-left">
            <GraduationCap className="w-5 h-5 text-violet-500" /> Pembimbing Penelitian
          </h2>
          <div className="grid gap-4 max-w-md">
            {SUPERVISORS.map(s => (
              <div key={s.name} className="surface p-5 flex items-center gap-4 hover:scale-[1.01] transition-transform">
                <div className={`w-14 h-14 bg-gradient-to-br ${s.color} rounded-2xl flex items-center justify-center text-white text-base font-bold flex-shrink-0 shadow-sm`}>
                  {s.initial}
                </div>
                <div className="text-left">
                  <h3 className="font-bold text-primary text-sm font-['Space_Grotesk']">{s.name}</h3>
                  <div className="text-xs text-indigo-650 dark:text-indigo-400 font-bold mt-1 uppercase tracking-wide">{s.role}</div>
                  <div className="text-xs text-muted mt-0.5">{s.dept}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acknowledgement */}
        <div className="surface p-6 text-left">
          <h2 className="font-bold text-primary mb-3 flex items-center gap-2 font-['Space_Grotesk']">
            <Award className="w-5 h-5 text-amber-500" /> Ucapan Terima Kasih
          </h2>
          <p className="text-muted text-sm leading-relaxed">
            Proyek penelitian ini dilaksanakan sebagai bagian dari persyaratan Tugas Akhir di
            Teknik Informatika, Fakultas Teknologi Industri dan Informatika Uhamka, Universitas Muhammadiyah Prof. DR. HAMKA.
            Tim ingin mengucapkan terima kasih yang tulus kepada pembimbing kami, Dr. Ir. Mohammad Givi Efgivia, M.Kom., atas bimbingan dan dukungan yang sangat berharga selama penelitian ini.
            Kami juga mengucapkan terima kasih kepada Teknik Informatika atas penyediaan sumber daya komputasi yang diperlukan
            untuk proyek ini. Apresiasi khusus kepada komunitas open-source atas pustaka dan alat yang
            membuat penelitian ini menjadi mungkin.
          </p>
        </div>
      </div>
    </div>
  );
}
