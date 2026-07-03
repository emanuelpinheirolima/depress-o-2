import { useNavigate } from "react-router";
import { ArrowLeft, BookOpen, Heart, Github, Mail, ExternalLink, Shield, Zap, Users } from "lucide-react";

export function SobreScreen() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col h-full overflow-y-auto px-5 pt-2 pb-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate("/perfil")} className="text-white/40 hover:text-white/70 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-white font-semibold text-base">Sobre o Aplicativo</h2>
      </div>

      {/* Hero */}
      <div className="flex flex-col items-center text-center mb-8">
        <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-[#c10c99] to-[#7c3aed] flex items-center justify-center shadow-[0_0_60px_rgba(193,12,153,0.5)] mb-4">
          <BookOpen size={36} className="text-white" />
        </div>
        <h1 className="text-white text-2xl font-bold tracking-tight">StudyApp</h1>
        <p className="text-[#c10c99] text-sm font-semibold mt-0.5">Versão 1.0.0</p>
        <p className="text-white/40 text-sm mt-3 leading-relaxed max-w-[260px]">
          Organize seus estudos, gerencie tarefas e alcance seus objetivos acadêmicos.
        </p>
      </div>

      {/* Features */}
      <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] p-4 mb-4">
        <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest mb-3">Funcionalidades</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Zap, label: "Produtividade", cor: "#eab308" },
            { icon: Shield, label: "Segurança", cor: "#22c55e" },
            { icon: Users, label: "Colaboração", cor: "#3b82f6" },
          ].map(({ icon: Icon, label, cor }) => (
            <div key={label} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.03]">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: `${cor}18` }}>
                <Icon size={18} style={{ color: cor }} />
              </div>
              <span className="text-white/55 text-[11px] font-medium text-center">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Equipe */}
      <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] overflow-hidden mb-4">
        <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest px-4 pt-3 pb-2">Desenvolvido por</p>
        {[
          { nome: "Grupo 3 — Turma 2B", papel: "Desenvolvimento Mobile", avatar: "G3" },
          { nome: "Prof. Ana Carvalho", papel: "Orientadora", avatar: "AC" },
        ].map(({ nome, papel, avatar }, i, arr) => (
          <div
            key={nome}
            className={`flex items-center gap-3 px-4 py-3 ${i < arr.length - 1 ? "border-b border-white/[0.05]" : ""}`}
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c10c99]/60 to-[#7c3aed]/60 flex items-center justify-center text-white text-xs font-bold flex-none">
              {avatar}
            </div>
            <div>
              <p className="text-white/80 text-sm font-medium">{nome}</p>
              <p className="text-white/35 text-xs">{papel}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Escola */}
      <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] p-4 mb-4">
        <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest mb-2">Instituição</p>
        <p className="text-white/70 text-sm font-medium">Escola Estadual Técnica</p>
        <p className="text-white/35 text-xs mt-0.5">Disciplina: Desenvolvimento Mobile</p>
        <p className="text-white/35 text-xs">Atividade Prática — Protótipo Figma / React Native</p>
      </div>

      {/* Contato */}
      <div className="rounded-2xl bg-[#0d0928] border border-white/[0.06] overflow-hidden mb-6">
        <p className="text-white/30 text-[10px] font-semibold uppercase tracking-widest px-4 pt-3 pb-1">Contato</p>
        {[
          { icon: Mail, label: "grupo3@escola.edu.br" },
          { icon: Github, label: "github.com/studyapp-grupo3" },
        ].map(({ icon: Icon, label }, i) => (
          <button
            key={label}
            className={`w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/[0.03] transition-colors ${i === 0 ? "border-b border-white/[0.05]" : ""}`}
          >
            <div className="flex items-center gap-3">
              <Icon size={15} className="text-white/40" />
              <span className="text-white/60 text-sm">{label}</span>
            </div>
            <ExternalLink size={12} className="text-white/20" />
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-1.5 text-white/20 text-xs">
          <span>Feito com</span>
          <Heart size={11} className="text-[#c10c99]" fill="#c10c99" />
          <span>por estudantes, para estudantes</span>
        </div>
        <p className="text-white/10 text-xs">© 2025 StudyApp — Todos os direitos reservados</p>
      </div>
    </div>
  );
}
