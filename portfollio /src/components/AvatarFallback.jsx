export default function AvatarFallback() {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[540px] items-center justify-center">
      <div className="absolute inset-x-8 bottom-10 h-40 rounded-[40%] bg-accent/25 blur-3xl" />
      <div className="relative h-[88%] w-[90%] [perspective:1000px]">
        <div className="absolute inset-0 rounded-[2rem] border border-accent/30 bg-[#10101d]/80 shadow-[0_0_70px_rgba(155,92,255,0.28)] [transform:rotateX(8deg)_rotateY(-14deg)]">
          <div className="absolute left-[16%] top-[22%] h-16 w-16 rounded-full bg-[#e0b899]" />
          <div className="absolute left-[13%] top-[38%] h-24 w-[5.5rem] rounded-[28px] bg-[#4a2d86]" />
          <div className="absolute right-[10%] top-[18%] h-32 w-44 rounded-xl border border-accent/40 bg-[#090714] p-3 shadow-[0_0_24px_rgba(155,92,255,0.25)]">
            <div className="mb-2 h-1.5 w-16 rounded bg-accent-soft" />
            <div className="mb-2 h-1.5 w-28 rounded bg-white/30" />
            <div className="mb-2 h-1.5 w-20 rounded bg-accent/70" />
            <div className="h-1.5 w-24 rounded bg-white/20" />
          </div>
          <div className="absolute bottom-[18%] left-[10%] right-[10%] h-3 rounded-full bg-accent/80" />
        </div>
      </div>
      <p className="sr-only">Stylized 3D developer avatar fallback</p>
    </div>
  )
}
