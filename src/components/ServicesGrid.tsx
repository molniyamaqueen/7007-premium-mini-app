export const ServicesGrid = () => {
    const services = [
        { icon: '📞', title: 'Прозвоны', desc: 'Решаем кейс напрямую', href: 'https://t.me/captainscalls1', color: 'ig' },
        { icon: '🏦', title: 'Банки', desc: 'Чарджбеки и возвраты', href: 'https://t.me/captainsbanks', color: 'ib' },
        { icon: '👤', title: 'Аккаунты', desc: 'Широкий выбор', href: 'https://t.me/captainsaccs', color: 'ig' },
        { icon: '💱', title: 'OTC', desc: 'Безопасный обмен', href: 'https://t.me/+dsFxHD_ySfc5NjE6', color: 'ip' }
    ];

    return (
        <section className="p-5 max-w-[960px] mx-auto py-12">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-8 h-[3px] bg-gradient-to-r from-[#D4A000] to-[#F0C020] rounded-sm"></div>
                <h2 className="font-['Unbounded'] text-[16px] font-bold">Наши услуги</h2>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {services.map((s, i) => (
                    <div key={i} className="bg-[#0D0D0D] border border-white/[0.07] rounded-[14px] p-5 hover:border-[#D4A000]/35 hover:bg-[#111] transition-all">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center mb-4 bg-white/5">{s.icon}</div>
                        <h3 className="font-['Unbounded'] text-[12px] font-bold mb-2 text-[#e0e0e0]">{s.title}</h3>
                        <p className="text-[13px] text-[#666] mb-4 leading-relaxed">{s.desc}</p>
                        <a href={s.href} className="flex items-center gap-1 text-[#D4A000] text-[13px] font-semibold">Перейти →</a>
                    </div>
                ))}
            </div>
        </section>
    );
};