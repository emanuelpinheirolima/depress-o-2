import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, Eye, EyeOff, BookOpen } from "lucide-react";

export function LoginScreen() {
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <div className="flex flex-col h-full px-6 py-8">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-12">
        <div className="w-9 h-9 rounded-xl bg-[#c10c99] flex items-center justify-center shadow-[0_0_20px_rgba(193,12,153,0.5)]">
          <BookOpen size={18} className="text-white" />
        </div>
        <span className="text-white font-semibold text-lg tracking-tight">StudyApp</span>
      </div>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-white text-3xl font-semibold leading-tight mb-2">Bem-vindo<br />de volta!</h1>
        <p className="text-white/50 text-sm">
          Não tem uma conta?{" "}
          <button
            onClick={() => navigate("/cadastro")}
            className="text-[#c10c99] font-semibold underline-offset-2 hover:underline transition-all"
          >
            Cadastre-se aqui!
          </button>
        </p>
      </div>

      {/* Form */}
      <div className="flex flex-col gap-6 flex-1">
        {/* Email */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/60 text-xs font-medium uppercase tracking-wider">E-mail</label>
          <div className="flex items-center gap-3 border-b border-white/20 pb-3 group focus-within:border-[#c10c99] transition-colors duration-200">
            <Mail size={16} className="text-white/40 flex-none" />
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Digite seu e-mail"
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
            />
          </div>
        </div>

        {/* Senha */}
        <div className="flex flex-col gap-1.5">
          <label className="text-white/60 text-xs font-medium uppercase tracking-wider">Senha</label>
          <div className="flex items-center gap-3 border-b border-white/20 pb-3 group focus-within:border-[#c10c99] transition-colors duration-200">
            <Lock size={16} className="text-white/40 flex-none" />
            <input
              type={showPass ? "text" : "password"}
              value={senha}
              onChange={e => setSenha(e.target.value)}
              placeholder="Digite sua senha"
              className="flex-1 bg-transparent text-white text-sm placeholder:text-white/30 outline-none"
            />
            <button onClick={() => setShowPass(v => !v)} className="text-white/30 hover:text-white/60 transition-colors">
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <button className="text-[#c10c99] text-xs self-end mt-1 hover:opacity-80 transition-opacity">
            Esqueceu a senha?
          </button>
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Button */}
        <button
          onClick={() => navigate("/home")}
          className="w-full h-14 rounded-full bg-[#c10c99] text-white font-semibold text-base shadow-[0_4px_30px_rgba(193,12,153,0.45)] hover:shadow-[0_4px_40px_rgba(193,12,153,0.65)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          Entrar
        </button>

        {/* Divider */}
        <div className="flex items-center gap-3 my-2">
          <div className="flex-1 h-px bg-white/10" />
          <span className="text-white/30 text-xs">ou continue com</span>
          <div className="flex-1 h-px bg-white/10" />
        </div>

        {/* Google */}
        <button className="w-full h-12 rounded-full border border-white/15 flex items-center justify-center gap-2 text-white/70 text-sm font-medium hover:bg-white/5 transition-colors">
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Google
        </button>

        <p className="text-center text-white/20 text-xs pb-2">
          Ao entrar, você concorda com nossos{" "}
          <span className="text-white/40">Termos de Uso</span>
        </p>
      </div>
    </div>
  );
}
