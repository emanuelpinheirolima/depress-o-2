import { ReactNode } from "react";

export function MobileFrame({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#030110] flex items-center justify-center p-4">
      <div className="relative w-[390px] h-[844px] bg-[#050214] rounded-[44px] overflow-hidden shadow-[0_40px_120px_rgba(193,12,153,0.25),0_0_0_1px_rgba(255,255,255,0.06)] flex flex-col">
        {/* Status bar */}
        <div className="flex-none flex items-center justify-between px-8 pt-4 pb-2">
          <span className="text-white/60 text-xs font-medium">9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex gap-0.5 items-end h-3">
              {[3, 5, 7, 9].map((h, i) => (
                <div key={i} className="w-1 rounded-sm bg-white/60" style={{ height: h }} />
              ))}
            </div>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M8 2.5C9.8 2.5 11.4 3.2 12.6 4.3L14 2.9C12.4 1.4 10.3 0.5 8 0.5C5.7 0.5 3.6 1.4 2 2.9L3.4 4.3C4.6 3.2 6.2 2.5 8 2.5Z" fill="rgba(255,255,255,0.6)"/>
              <path d="M8 5.5C9 5.5 9.9 5.9 10.6 6.5L12 5.1C10.9 4.1 9.5 3.5 8 3.5C6.5 3.5 5.1 4.1 4 5.1L5.4 6.5C6.1 5.9 7 5.5 8 5.5Z" fill="rgba(255,255,255,0.6)"/>
              <circle cx="8" cy="9.5" r="1.5" fill="rgba(255,255,255,0.6)"/>
            </svg>
            <div className="flex items-center gap-0.5">
              <div className="h-3 w-5 rounded-sm border border-white/40 p-px">
                <div className="h-full w-3/4 bg-white/60 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-none">
          {children}
        </div>
      </div>
    </div>
  );
}
