// src/app/components/PrizeCard.tsx
export const PrizeCard = ({ title, amount }: { title: string, amount: string }) => (
  <div className="bg-[var(--accent-gold)] p-6 rounded-2xl border border-white/10 shadow-lg">
    <h2 className="text-sm uppercase tracking-widest opacity-80">{title}</h2>
    <p className="text-2xl font-bold mt-2">{amount}</p>
  </div>
);