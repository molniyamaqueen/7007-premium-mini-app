export const ReferralSystem = () => (
    <section className="max-w-4xl mx-auto p-6">
        <div className="bg-[#111] border-2 border-dashed border-[#22C55E]/30 rounded-2xl p-8">
            <h2 className="font-['Unbounded'] text-xl font-bold mb-4 text-[#22C55E]">🚀 Реферальная программа</h2>
            <p className="text-[#888] mb-6">Привлекай трафик и забирай дополнительные бонусы:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="p-4 bg-[#080808] rounded-xl border border-white/5">5 приглашений — <b>3 прокси</b></div>
                <div className="p-4 bg-[#080808] rounded-xl border border-white/5">10 приглашений — <b>6 прокси</b></div>
                <div className="p-4 bg-[#080808] rounded-xl border border-white/5">20 приглашений — <b>15 прокси</b></div>
            </div>
            <div className="text-center">
                <p className="text-sm text-[#555] mb-4">Напиши «РЕФ ССЫЛКА» в лс админу, чтобы получить свой линк</p>
                <a href="https://t.me/captainsadmin" className="inline-block bg-[#22C55E] text-black px-8 py-3 rounded-lg font-bold">Получить ссылку</a>
            </div>
        </div>
    </section>
);