import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Bell, Moon, Lock, Globe, Palette, ChevronRight, Volume2, Smartphone } from "lucide-react";
import { BottomNav } from "../components/BottomNav";

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className="relative w-11 h-6 rounded-full transition-all duration-300 flex-none"
      style={{ background: on ? "#c10c99" : "rgba(255,255,255,0.12)" }}
    >
      <div
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300"
        style={{ left: on ? "calc(100% - 22px)" : "2px" }}
      />
    </button>
  );
}

const grupos = [
  {
    titulo: "Notificações",
    items: [
      { icon: Bell, label: "Notificações push", key: "push" },
      { icon: Volume2, label: "Sons do aplicativo", key: "sons" },
      { icon: Smartphone, label: "Vibração", key: "vibracao" },
    ],
  },
  {
    titulo: "Aparência",
    items: [
      { icon: Moon, label: "Modo escuro", key: "dark" },
      { icon: Palette, label: "Tema colorido", key: "tema" },
    ],
  },
  {
    titulo: "Privacidade",
    items: [
      { icon: Lock, label: "Autenticação biométrica", key: "bio" },
      { icon: Globe, label: "Dados de uso anônimos", key: "dados" },
    ],
  },
];

export function ConfiguracoesScreen() {
  const navigate = useNavigate();
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    push: true,
    sons: true,
    vibracao: false,
    dark: true,
    tema: false,
    bio: false,
    dados: true,
  });

  const toggle = (key: string) => setToggles(t => ({ ...t, [key]: !t[key] }));

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto px-5 pt-2 pb-4">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => navigate("/home")} className="text-white/40 hover:text-white/70 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <h2 className="text-white font-semibold text-base">Configurações</h2>
        </div>

        {/* Perfil resumido */}
        <button
          onClick={() => navigate("/perfil")}
          className="w-full flex items-center gap-3 p-4 rounded-2xl bg-gradient-to-r from-[#c10c99]/20 to-[#7c3aed]/10 border border-[#c10c99]/25 mb-6 hover:from-[#c10c99]/30 transition-all"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c10c99] to-[#7c3aed] flex items-center justify-center text-white font-bold text-lg flex-none shadow-[0_0_20px_rgba(193,12,153,0.35)]">
            J
          </div>
          <div className="flex-1 text-left">
            <p className="text-white font-semibold text-sm">João Silva</p>
            <p className="text-white/40 text-xs">joao@email.com</p>
          </div>
          <ChevronRight size={16} className="text-white/25" />
        </button>

        {/* Toggle groups */}
        <div className="space-y-5">
          {grupos.map(({ titulo, items }) => (
            <div key={titulo} className="rounded-2xl bg-[#0d0928] border border-white/[0.06] overflow-hidden">
              <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest px-4 pt-3 pb-1">{titulo}</p>
              {items.map(({ icon: Icon, label, key }, i) => (
                <div
                  key={key}
                  className={`flex items-center justify-between px-4 py-3.5 ${i < items.length - 1 ? "border-b border-white/[0.05]" : ""}`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white/[0.05] flex items-center justify-center">
                      <Icon size={15} className="text-white/50" />
                    </div>
                    <span className="text-white/75 text-sm font-medium">{label}</span>
                  </div>
                  <Toggle on={toggles[key]} onChange={() => toggle(key)} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Idioma */}
        <div className="mt-5 rounded-2xl bg-[#0d0928] border border-white/[0.06] overflow-hidden">
          <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest px-4 pt-3 pb-1">Idioma</p>
          <button className="w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.03] transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-white/[0.05] flex items-center justify-center">
                <Globe size={15} className="text-white/50" />
              </div>
              <span className="text-white/75 text-sm font-medium">Português (BR)</span>
            </div>
            <ChevronRight size={14} className="text-white/20" />
          </button>
        </div>

        {/* Sobre link */}
        <button
          onClick={() => navigate("/sobre")}
          className="mt-5 w-full rounded-2xl bg-[#0d0928] border border-white/[0.06] flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.03] transition-colors"
        >
          <span className="text-white/50 text-sm font-medium">Sobre o aplicativo</span>
          <ChevronRight size={14} className="text-white/20" />
        </button>

        <p className="text-center text-white/15 text-xs mt-5">StudyApp v1.0.0</p>
      </div>

      <BottomNav />
    </div>
  );
}
