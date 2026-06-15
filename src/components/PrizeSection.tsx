export const PrizeSection = () => (
    <section className="max-w-4xl mx-auto p-6">
        <div className="bg-[#0D0D0D] border border-[#D4A000]/20 rounded-2xl p-8 mb-8">
            <h2 className="font-['Unbounded'] text-2xl font-bold mb-6 text-[#D4A000]">🏆 Призовые места</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white/5 p-4 rounded-xl text-center">🥇 1 место — 100$</div>
                <div className="bg-white/5 p-4 rounded-xl text-center">🥈 2 место — 100$</div>
                <div className="bg-white/5 p-4 rounded-xl text-center">🥉 3 место — 75$</div>
            </div>
            <h2 className="font-['Unbounded'] text-xl font-bold mt-10 mb-6 text-white">🔥 Приватное комьюнити (4-8 места)</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-sm">
                {['David Ustim', 'Барбер', 'Bogi', 'santa', 'Бузик'].map(name => (
                    <div key={name} className="bg-[#1a1a1a] p-3 rounded-lg text-center">🎁 {name}</div>
                ))}
            </div>
        </div>
    </section>
);