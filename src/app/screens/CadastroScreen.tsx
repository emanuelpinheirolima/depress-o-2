import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff, User, BookOpen, ArrowLeft } from "lucide-react";

export function CadastroScreen() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", senha: "", confirmar: "" });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const fields = [
    {
      key: "nome" as const,
      label: "Nome completo",
      placeholder: "Digite seu nome",
      type: "text",
      icon: User,
    },
    {
      key: "email" as const,
      label: "E-mail",
      placeholder: "Digite seu e-mail",
      type: "email",
      icon: Mail,
    },
  ];

  return (
    <div className="flex flex-col h-full px-6 py-6">
      {/* Back */}
      <button
        onClick={() => navigate("/")}
        className="flex items-center gap-2 text-white/40 hover:text-white/70 transition-colors mb-8 self-start"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Voltar</span>
      </button>

      {/* Logo + Header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="w-9 h-9 rounded-xl bg-[#c10c99] flex items-center justify-center shadow-[0_0_20px_rgba(193,12,153,0.5)]">
          <BookOpen size={18} className="text-white" />
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">StudyApp</span>
      </div>

      <div className="mb-8">
        <h1 className="text-white text-3xl font-semibold leading-tight mb-2">Criar conta</h1>
        <p className="text-white/50 text-sm">
          Já tem uma conta?{" "}
          <button
            onClick={() => navigate("/")}
            className="text-[#c10c99] font-semibold hover:underline underline-offset-2 transition-all"
          >
            Faça login aqui!
          </button>
        </p>
      </div>

      <div className="flex flex-col gap-6 flex-1">
        {/* Text fields */}
        {fields.map(({ key, label, placeholder, type, icon: Icon }) => (
          <div key={key} className="flex flex-col gap-1.5">
            <label className="text-white/60 text-xs font-medium uppercase tracking-wider">{label}</label>
            <div className="flex items-center gap-3 border-b border-white/20 pb-3 focus-within:border-[#c10c99] transition-colors duration-200">
              <Icon size={16} className="text-white/40 flex-none" />
              <input
                type={type}
                value={form[key]}
                onChange={set(key)}
                placeholder={placeholder}
                className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
              />
            </div>
          </div>
        ))}

        {/* Senha */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/60 text-xs font-medium uppercase tracking-wider">Senha</label>
          <div className="flex items-center gap-3 border-b border-white/20 pb-3 focus-within:border-[#c10c99] transition-colors duration-200">
            <Lock size={16} className="text-white/40 flex-none" />
            <input
              type={showPass ? "text" : "password"}
              value={form.senha}
              onChange={set("senha")}
              placeholder="Digite sua senha"
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
            />
            <button onClick={() => setShowPass(v => !v)} className="text-white/30 hover:text-white/60 transition-colors">
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

        {/* Confirmar senha */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/60 text-xs font-medium uppercase tracking-wider">Confirmar senha</label>
          <div className="flex items-center gap-3 border-b border-white/20 pb-3 focus-within:border-[#c10c99] transition-colors duration-200">
            <Lock size={16} className="text-white/40 flex-none" />
            <input
              type={showConfirm ? "text" : "password"}
              value={form.confirmar}
              onChange={set("confirmar")}
              placeholder="Confirme sua senha"
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
            />
            <button onClick={() => setShowConfirm(v => !v)} className="text-white/30 hover:text-white/60 transition-colors">
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {form.confirmar && form.senha !== form.confirmar && (
            <p className="text-red-400 text-xs mt-1">As senhas não coincidem</p>
          )}
        </div>

        {/* Password strength */}
        {form.senha.length > 0 && (
          <div>
            <div className="flex gap-1 mb-1">
              {[1, 2, 3, 4].map(n => (
                <div
                  key={n}
                  className="flex-1 h-1 rounded-full transition-all duration-300"
                  style={{
                    background: form.senha.length >= n * 3
                      ? n <= 1 ? "#ef4444" : n === 2 ? "#f97316" : n === 3 ? "#eab308" : "#22c55e"
                      : "rgba(255,255,255,0.1)"
                  }}
                />
              ))}
            </div>
            <p className="text-white/30 text-[10px]">
              {form.senha.length < 4 ? "Muito fraca" : form.senha.length < 7 ? "Fraca" : form.senha.length < 10 ? "Boa" : "Forte"}
            </p>
          </div>
        )}

        <div className="flex-1" />

        {/* Terms */}
        <p className="text-white/25 text-xs text-center leading-relaxed">
          Ao criar uma conta, você concorda com os{" "}
          <span className="text-white/45">Termos de Uso</span>{" "}
          e a{" "}
          <span className="text-white/45">Política de Privacidade</span>
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/home")}
          className="w-full h-14 rounded-full bg-[#c10c99] text-white font-semibold text-base shadow-[0_4px_30px_rgba(193,12,153,0.45)] hover:shadow-[0_4px_40px_rgba(193,12,153,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mb-2"
        >
          Cadastrar
        </button>
      </div>
    </div>
  );
}
