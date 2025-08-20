"use client";

import { useState } from "react";

export default function DesignTwo() {
  const [amount, setAmount] = useState<number>(0);

  const increase = (delta: number) => setAmount((v) => Math.max(0, v + delta));
  const decrease = (delta: number) => setAmount((v) => Math.max(0, v - delta));

  return (
    <div className="min-h-screen w-full bg-[#190B2A] text-white px-6 py-12">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
        {/* Total Staked */}
        <section className="rounded-3xl bg-gradient-to-b from-[#1f3a63] to-[#152641] p-8 shadow-2xl">
          <h2 className="text-center text-white/90 text-xl tracking-wide">Total Staked</h2>
          <div className="mt-4 flex items-baseline justify-center gap-2">
            <span className="text-4xl">Đ</span>
            <span className="text-5xl font-semibold">0.00</span>
          </div>
          <div className="mt-10 flex justify-center">
            <div className="flex w-[320px] items-center rounded-full bg-white/15 p-1">
              <div className="flex flex-1 items-center gap-2 rounded-full bg-transparent px-3 py-2 text-sm text-white/80">
                <span>Đ</span>
                <span>0.00</span>
              </div>
              <div className="flex flex-1 items-center justify-center rounded-full bg-white text-[#18213b] px-3 py-2 text-sm font-semibold">
                Daily
              </div>
            </div>
          </div>
        </section>

        {/* Staking Panel */}
        <section className="rounded-3xl bg-[#ff9f2a] p-8 shadow-2xl">
          <h2 className="text-center text-3xl font-semibold tracking-wide">STAKING</h2>
          <div className="mt-6 flex items-stretch gap-2">
            <button
              onClick={() => decrease(1)}
              className="h-12 w-20 rounded-lg bg-white/70 text-[#9a5e00] text-2xl font-bold"
            >
              -
            </button>
            <input
              value={amount}
              readOnly
              className="h-12 flex-1 rounded-lg bg-white/90 text-center text-xl font-semibold text-[#2a1b06]"
            />
            <button
              onClick={() => increase(1)}
              className="h-12 w-20 rounded-lg bg-white/70 text-[#9a5e00] text-2xl font-bold"
            >
              +
            </button>
          </div>

          <div className="mt-4 grid grid-cols-4 gap-3">
            {[100, 5000, 10000, 100000].map((n) => (
              <button
                key={n}
                onClick={() => increase(n)}
                className="rounded-full bg-white/70 px-4 py-2 text-sm font-semibold text-[#7a4a00]"
              >
                +{n.toLocaleString("en-US", { notation: n >= 10000 ? "compact" : "standard" })}
              </button>
            ))}
          </div>

          <button
            disabled
            className="mt-6 w-full rounded-xl bg-white/60 py-3 text-center text-lg font-semibold text-[#6d4606]"
          >
            STAKE
          </button>

          <div className="mt-6 flex items-center justify-center gap-6">
            <div className="rounded-2xl border border-white/70 px-6 py-3 text-center text-white">
              <div className="text-xs">Available</div>
              <div className="text-lg font-semibold">0.00 DAI</div>
            </div>
            <button className="rounded-2xl bg-white/70 px-6 py-3 text-[#7a4a00] font-semibold">
              RESTAKE
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

