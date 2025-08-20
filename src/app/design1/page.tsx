export default function DesignOne() {
  return (
    <div className="min-h-screen w-full bg-[#190B2A] text-white px-6 py-10">
      {/* Top stats banner */}
      <section className="mx-auto max-w-6xl rounded-2xl bg-gradient-to-b from-[#2a1e46] to-[#24183d] p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm sm:text-base text-white/80">
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold leading-none">642</span>
              <span className="pb-0.5">Days</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold leading-none">10</span>
              <span className="pb-0.5">Hours</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold leading-none">26</span>
              <span className="pb-0.5">Min</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold leading-none">11</span>
              <span className="pb-0.5">Sec</span>
            </div>
          </div>
          <button className="rounded-full bg-white/90 px-5 py-2 text-sm font-semibold text-[#1b0f30] shadow hover:bg-white">
            Earn upto 120%
          </button>
        </div>
      </section>

      {/* Pool cards */}
      <section className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2">
        {/* POL card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#4a2eac] to-[#9039f5] p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-lg">⛓️</span>
              <span className="text-sm tracking-wide">POL</span>
            </div>
            <span className="text-sm text-white/80">$23,281.33</span>
          </div>
          <div className="mt-6 grid grid-cols-4 gap-3 text-center text-white/85">
            <div>
              <div className="text-xs">271</div>
              <div className="text-[10px] text-white/70">Days</div>
            </div>
            <div>
              <div className="text-xs">01</div>
              <div className="text-[10px] text-white/70">Hours</div>
            </div>
            <div>
              <div className="text-xs">51</div>
              <div className="text-[10px] text-white/70">Min</div>
            </div>
            <div>
              <div className="text-xs">11</div>
              <div className="text-[10px] text-white/70">Sec</div>
            </div>
          </div>
          <div className="mt-6">
            <div className="rounded-full bg-white/20 p-1">
              <div className="rounded-full bg-white/90 px-4 py-2 text-center text-sm font-semibold text-[#2a1060]">
                Dashboard
              </div>
            </div>
          </div>
        </div>

        {/* DAI card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#ffb24d] to-[#ff7f2a] p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/30 text-lg">Đ</span>
              <span className="text-sm tracking-wide">DAI</span>
            </div>
            <span className="text-sm text-white/90">$1</span>
          </div>
          <div className="mt-6 grid grid-cols-4 gap-3 text-center text-white/90">
            <div>
              <div className="text-xs">00</div>
              <div className="text-[10px] text-white/70">Days</div>
            </div>
            <div>
              <div className="text-xs">00</div>
              <div className="text-[10px] text-white/70">Hours</div>
            </div>
            <div>
              <div className="text-xs">00</div>
              <div className="text-[10px] text-white/70">Min</div>
            </div>
            <div>
              <div className="text-xs">00</div>
              <div className="text-[10px] text-white/70">Sec</div>
            </div>
          </div>
          <div className="mt-6">
            <div className="rounded-full bg-white/30 p-1">
              <div className="rounded-full bg-white/90 px-4 py-2 text-center text-sm font-semibold text-[#713c0d]">
                Stake Now
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

