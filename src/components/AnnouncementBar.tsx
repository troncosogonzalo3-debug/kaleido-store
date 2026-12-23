"use client";

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/[0.08] bg-[#0b0607]/90 backdrop-blur-md px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.2em] text-[#d6d3ce]">
      <span>Stock único 1/1</span>
      <span className="mx-2.5 text-[#dc2626]">✦</span>
      <span>Envíos a todo Chile</span>
      <span className="hidden sm:inline">
        <span className="mx-2.5 text-[#dc2626]">✦</span>
        <span>10% OFF llevando 2 o más prendas</span>
      </span>
    </div>
  );
}
