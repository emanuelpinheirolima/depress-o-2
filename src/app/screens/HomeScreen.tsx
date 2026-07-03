import { useNavigate } from "react-router";
import { BookOpen, Calendar, CheckSquare, BarChart2, Bell, ChevronRight, Clock, Flame, Star } from "lucide-react";
import { BottomNav } from "../components/BottomNav";

const tarefas = [
  { materia: "Matemática", tarefa: "Lista de exercícios — Cap. 5", prazo: "Hoje, 23:59", cor: "#7c3aed", done: false },
  { materia: "História", tarefa: "Resumo da Revolução Industrial", prazo: "Amanhã, 08:00", cor: "#c10c99", done: true },
  { materia: "Física", tarefa: "Relatório do experimento", prazo: "Sex, 18:00", cor: "#2563eb", done: false },
];

const botoes = [
  { icon: CheckSquare, label: "Minhas\nTarefas", cor: "#c10c99", bg: "rgba(193,12,153,0.12)", rota: "/home" },
  { icon: Calendar, label: "Calendário", cor: "#7c3aed", bg: "rgba(124,58,237,0.12)", rota: "/home" },
  { icon: BookOpen, label: "Notas", cor: "#2563eb", bg: "rgba(37,99,235,0.12)", rota: "/home" },
  { icon: BarChart2, label: "Progresso", cor: "#059669", bg: "rgba(5,150,105,0.12)", rota: "/home" },
];

export function HomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-4 space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/40 text-xs font-medium uppercase tracking-widest">Quinta-feira, 3 Jul</p>
            <h2 className="text-white text-xl font-semibold mt-0.5">Olá, João! 👋</h2>
          </div>
          <button
            onClick={() => navigate("/perfil")}
            className="relative"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#c10c99] to-[#7c3aed] flex items-center justify-center text-white font-semibold text-sm shadow-[0_0_16px_rgba(193,12,153,0.4)]">
              J
            </div>
            <Bell size={14} className="absolute -top-0.5 -right-0.5 text-[#c10c99] bg-[#050214] rounded-full p-px" />
          </button>
        </div>

        {/* Progress card */}
        <div className="rounded-2xl p-4 bg-gradient-to-br from-[#c10c99]/90 to-[#7c3aed]/80 shadow-[0_8px_32px_rgba(193,12,153,0.3)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-white/70 text-xs font-medium">Progresso de hoje</p>
              <p className="text-white text-2xl font-bold mt-0.5">68%</p>
            </div>
            <div className="flex items-center gap-1 bg-white/15 rounded-full px-3 py-1.5">
              <Flame size={14} className="text-orange-300" />
              <span className="text-white text-xs font-semibold">12 dias</span>
            </div>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full transition-all" style={{ width: "68%" }} />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-white/60 text-xs">5 de 8 tarefas</span>
            <span className="text-white/60 text-xs flex items-center gap-1"><Clock size={10} /> 2h 40min</span>
          </div>
        </div>

        {/* Ações rápidas */}
        <div>
          <p className="text-white/50 text-xs font-medium uppercase tracking-widest mb-3">Ações rápidas</p>
          <div className="grid grid-cols-4 gap-2">
            {botoes.map(({ icon: Icon, label, cor, bg }) => (
              <button
                key={label}
                className="flex flex-col items-center gap-2 py-3 rounded-2xl transition-all duration-200 hover:scale-105 active:scale-95"
                style={{ background: bg }}
              >
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${cor}22` }}>
                  <Icon size={20} style={{ color: cor }} />
                </div>
                <span className="text-white/70 text-[10px] font-medium leading-tight text-center whitespace-pre-line">{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Streak badges */}
        <div className="flex gap-2">
          {[
            { label: "Sequência", value: "12d", icon: Flame, cor: "#f97316" },
            { label: "Pontos", value: "1.840", icon: Star, cor: "#eab308" },
          ].map(({ label, value, icon: Icon, cor }) => (
            <div key={label} className="flex-1 rounded-2xl bg-[#0d0928] border border-white/[0.06] p-3 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${cor}18` }}>
                <Icon size={18} style={{ color: cor }} />
              </div>
              <div>
                <p className="text-white/40 text-[10px] font-medium">{label}</p>
                <p className="text-white font-semibold text-sm">{value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tarefas recentes */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-white/50 text-xs font-medium uppercase tracking-widest">Tarefas pendentes</p>
            <button className="text-[#c10c99] text-xs flex items-center gap-0.5 font-medium hover:opacity-80">
              Ver todas <ChevronRight size={12} />
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {tarefas.map((t, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-2xl bg-[#0d0928] border border-white/[0.06] transition-all hover:border-white/10"
              >
                <div className="w-1 self-stretch rounded-full flex-none" style={{ background: t.cor }} />
                <div className="flex-1 min-w-0">
                  <p className="text-white/40 text-[10px] font-medium uppercase tracking-wider">{t.materia}</p>
                  <p className={`text-sm font-medium truncate mt-0.5 ${t.done ? "line-through text-white/25" : "text-white/85"}`}>
                    {t.tarefa}
                  </p>
                  <p className="text-white/30 text-[10px] mt-0.5 flex items-center gap-1">
                    <Clock size={9} /> {t.prazo}
                  </p>
                </div>
                <div
                  className="w-5 h-5 rounded-full border-2 flex-none flex items-center justify-center"
                  style={{ borderColor: t.done ? t.cor : "rgba(255,255,255,0.15)", background: t.done ? t.cor : "transparent" }}
                >
                  {t.done && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
