export const LinksGrid = () => (
  <section className="px-5 pb-16 max-w-[960px] mx-auto grid grid-cols-2 gap-3 md:grid-cols-4">
    {[
      { n: 'Основной канал', h: '#' },
      { n: 'Общий чат', h: 'https://t.me/+ngTgI0msgKc4ODgy' },
      { n: 'Прозвоны', h: 'https://t.me/captainscalls1' },
      { n: 'Отзывы', h: 'https://t.me/captainsreviewss' },
      { n: 'Банки', h: 'https://t.me/captainsbanks' },
      { n: 'Аккаунты', h: 'https://t.me/captainsaccs' },
      { n: 'OTC', h: 'https://t.me/+dsFxHD_ySfc5NjE6' },
      { n: 'Скам-лист', h: 'https://t.me/+YDFjZr5RC_s0ZjYy' },
      { n: 'Buyer Service', h: 'https://t.me/captainsbuyer' },
      { n: 'Мемы', h: 'https://t.me/captainsmemes1' },
      { n: 'Вопросы', h: 'https://t.me/captainsadmin' },
      { n: 'Резерв', h: 'https://t.me/+uF4rcHhOmaZkMTVk' }
    ].map((l, i) => (
      <a key={i} href={l.h} className="bg-[#0D0D0D] border border-white/[0.07] rounded-[11px] p-[15px_17px] flex items-center gap-[11px] text-[#999] hover:bg-[#111] hover:border-[#D4A000]/30 hover:text-white transition-all">
        <span className="w-2 h-2 rounded-full bg-[#D4A000]"></span>
        {l.n}
      </a>
    ))}
  </section>
);