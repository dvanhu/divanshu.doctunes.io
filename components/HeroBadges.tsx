import React from "react";

export function MarvelLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center bg-[#e62429] px-2.5 py-1 text-white font-black tracking-tighter uppercase select-none rounded-[2px] shadow-md ${className}`} style={{ fontFamily: "Impact, 'Arial Black', sans-serif" }}>
      <span className="text-sm tracking-wider font-extrabold leading-none">MARVEL</span>
    </div>
  );
}

export function DcLogo({ className = "h-7" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center justify-center bg-[#004f9f] text-white font-black rounded-full w-8 h-8 border-2 border-white/80 shadow-md select-none ${className}`} style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif" }}>
      <span className="text-xs font-black tracking-normal leading-none">DC</span>
    </div>
  );
}

export function ArcReactorIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" fill="#0284c7" fillOpacity="0.25" />
      <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="2" fill="#38bdf8" />
      <line x1="12" y1="2" x2="12" y2="7" stroke="currentColor" strokeWidth="2" />
      <line x1="12" y1="17" x2="12" y2="22" stroke="currentColor" strokeWidth="2" />
      <line x1="2" y1="12" x2="7" y2="12" stroke="currentColor" strokeWidth="2" />
      <line x1="17" y1="12" x2="22" y2="12" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function BatSignalIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 4c.8 0 1.2.6 1.4 1.2.5.3 1.2.2 1.6 0 .4 1 1.2 1.8 2.2 2 1.8.5 3.8.4 5.8 1.8-1 1.2-2.5 1.5-4 1.5-1.5 1.5-2 3.5-3.5 5-.8.8-2 1.5-3.5 1.5s-2.7-.7-3.5-1.5c-1.5-1.5-2-3.5-3.5-5-1.5 0-3-.3-4-1.5 2-1.4 4-1.3 5.8-1.8 1-.2 1.8-1 2.2-2 .4.2 1.1.3 1.6 0 .2-.6.6-1.2 1.4-1.2z" />
    </svg>
  );
}

export function SupermanShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <polygon points="3,4 21,4 18,17 12,22 6,17" stroke="#dc2626" strokeWidth="2.5" fill="#facc15" />
      <path d="M16 8h-6c-1 0-2 .8-2 1.8 0 1.8 4 1.4 4 3.2 0 1-1 2-2.5 2H8" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function CapShieldIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#dc2626" strokeWidth="3" fill="#ffffff" />
      <circle cx="12" cy="12" r="7" stroke="#dc2626" strokeWidth="2.5" fill="#2563eb" />
      <polygon points="12,8 13.2,10.8 16.2,11 13.8,13 14.6,16 12,14.3 9.4,16 10.2,13 7.8,11 10.8,10.8" fill="#ffffff" />
    </svg>
  );
}

export function FlashLightningIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" stroke="#dc2626" strokeWidth="2.5" fill="#ffffff" />
      <polygon points="13,3 6,13 12,13 11,21 18,11 12,11" fill="#facc15" stroke="#b45309" strokeWidth="1" />
    </svg>
  );
}

export function SpiderManMaskIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <ellipse cx="12" cy="12" rx="9" ry="11" fill="#dc2626" stroke="#991b1b" strokeWidth="1.5" />
      <path d="M7 10c1.5-1 3.5-1 4.5 1 0-2 2-3 4-2-1 3-3 5-4.5 5S7.5 13 7 10z" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
    </svg>
  );
}

export function DoomMaskIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <path d="M4 10c0-4.4 3.6-8 8-8s8 3.6 8 8v6c0 3.3-2.7 6-6 6h-4c-3.3 0-6-2.7-6-6v-6z" stroke="#047857" strokeWidth="2.5" fill="#10b981" fillOpacity="0.3" />
      <circle cx="9" cy="10" r="2.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
      <circle cx="15" cy="10" r="2.5" fill="#f59e0b" stroke="#0f172a" strokeWidth="1.5" />
      <rect x="10" y="15" width="4" height="4" rx="1" fill="#047857" stroke="#0f172a" strokeWidth="1.5" />
    </svg>
  );
}

export function ThorMjolnirIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <rect x="6" y="5" width="12" height="7" rx="1.5" fill="#94a3b8" stroke="#0f172a" strokeWidth="2" />
      <line x1="12" y1="12" x2="12" y2="21" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
      <path d="M10 21h4" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
