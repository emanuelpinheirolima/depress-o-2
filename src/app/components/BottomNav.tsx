import { useNavigate, useLocation } from "react-router";
import { Home, User, Settings, BookOpen } from "lucide-react";

const tabs = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: BookOpen, label: "Estudos", path: "/estudos" },
  { icon: User, label: "Perfil", path: "/perfil" },
  { icon: Settings, label: "Config", path: "/configuracoes" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className="flex-none bg-[#0a0720] border-t border-white/[0.07] px-2 py-2 pb-safe">
      <div className="flex items-center justify-around">
        {tabs.map(({ icon: Icon, label, path }) => {
          const active = location.pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200"
              style={{ color: active ? "#c10c99" : "rgba(255,255,255,0.35)" }}
            >
              <Icon size={22} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">{label}</span>
              {active && (
                <div className="w-1 h-1 rounded-full bg-[#c10c99] -mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
