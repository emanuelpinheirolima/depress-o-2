import { useNavigate } from "react-router";
import { ArrowLeft, Edit3, BookOpen, CheckSquare, Flame, Star, ChevronRight, LogOut, Info } from "lucide-react";
import { BottomNav } from "../components/BottomNav";

const materias = [
  { nome: "Matemática", horas: "14h 20min", cor: "#7c3aed" },
  { nome: "História", horas: "8h 05min", cor: "#c10c99" },
  { nome: "Física", horas: "6h 50min", cor: "#2563eb" },
  { nome: "Português", horas: "4h 15min", cor: "#059669" },
];

const stats = [
  { icon: CheckSquare, label: "Tarefas", value: "127", cor: "#c10c99" },
  { icon: Flame, label: "Sequência", value: "12d", cor: "#f97316" },
  { icon: Star, label: "Pontos", value: "1.840", cor: "#eab308" },
  { icon: BookOpen, label: "Horas", value: "34h", cor: "#7c3aed" },
];

export function PerfilScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto">
        {/* Header gradient */}
        <div className="relative px-5 pt-2 pb-6 bg-gradient-to-b from-[#1a0838] to-transparent">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate("/home")}
              className="text-white/40 hover:text-white/70 transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
            <h2 className="text-white font-semibold text-base">Meu Perfil</h2>
            <button className="text-white/40 hover:text-[#c10c99] transition-colors">
              <Edit3 size={18} />
            </button>
          </div>

          {/* Avatar */}
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#c10c99] to-[#7c3aed] flex items-center justify-center text-white text-3xl font-bold shadow-[0_0_40px_rgba(193,12,153,0.45)]">
                J
              </div>
              <button className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#c10c99] border-2 border-[#050214] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                <Edit3 size={12} className="text-white" />
              </button>
            </div>
            <div className="text-center">
              <h1 className="text-white text-xl font-semibold">João Silva</h1>
              <p className="text-white/40 text-sm">joao@email.com</p>
              <div className="inline-flex items-center gap-1.5 mt-2 bg-[#c10c99]/15 border border-[#c10c99]/30 rounded-full px-3 py-1">
                <Star size={11} className="text-[#c10c99]" />
                <span className="text-[#c10c99] text-xs font-semibold">Estudante PRO</span>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 space-y-5 pb-4">
          {/* Stats grid */}
          <div className="grid grid-cols-4 gap-2">
            {stats.map(({ icon: Icon, label, value, cor }) => (
              <div key={label} className="flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[#0d0928] border border-white/[0.06]">
                <Icon size={16} style={{ color: cor }} />
                <p className="text-white font-bold text-base leading-none">{value}</p>
                <p className="text-white/35 text-[9px] font-medium uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>

          {/* Progresso semanal */}
          <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] p-4">
            <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-4">Progresso semanal</p>
            <div className="flex items-end gap-2 h-20">
              {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => {
                const heights = [60, 85, 45, 100, 70, 30, 55];
                const isToday = i === 4;
                return (
                  <div key={d} className="flex-1 flex flex-col items-center gap-1.5">
                    <div
                      className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${heights[i]}%`,
                        background: isToday
                          ? "linear-gradient(to top, #c10c99, #7c3aed)"
                          : "rgba(255,255,255,0.08)"
                      }}
                    />
                    <span className="text-[9px] font-medium" style={{ color: isToday ? "#c10c99" : "rgba(255,255,255,0.3)" }}>
                      {d}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Matérias */}
          <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] p-4">
            <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-3">Tempo por matéria</p>
            <div className="flex flex-col gap-3">
              {materias.map(({ nome, horas, cor }) => (
                <div key={nome} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-2 h-2 rounded-full flex-none" style={{ background: cor }} />
                    <span className="text-white/70 text-sm">{nome}</span>
                  </div>
                  <span className="text-white/40 text-xs font-medium">{horas}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] overflow-hidden">
            {[
              { icon: Edit3, label: "Editar Perfil", color: "text-white/70" },
              { icon: Info, label: "Sobre o Aplicativo", color: "text-white/70", action: () => navigate("/sobre") },
              { icon: LogOut, label: "Sair", color: "text-red-400/80" },
            ].map(({ icon: Icon, label, color, action }, i, arr) => (
              <button
                key={label}
                onClick={action ?? (() => {})}
                className={`w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.04] transition-colors ${i < arr.length - 1 ? "border-b border-white/[0.06]" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={16} className={color} />
                  <span className={`text-sm font-medium ${color}`}>{label}</span>
                </div>
                <ChevronRight size={14} className="text-white/20" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
