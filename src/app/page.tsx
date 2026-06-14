"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  Trophy, Users, Gift, TrendingUp, CheckCircle2, 
  ExternalLink, MessageCircle, ShieldAlert, ChevronRight, UserPlus
} from "lucide-react";

// --- КОНФИГ КАНАЛОВ ---
const CHANNELS = [
  { id: 1, title: "BARBER PR$FIT", username: "@barber_profit", url: "https://t.me/telegram" },
  { id: 2, title: "SERVICE | 7007", username: "@service_7007", url: "https://t.me/telegram" },
  { id: 3, title: "DAVID USTIMENKO", username: "@david_ustim", url: "https://t.me/telegram" },
  { id: 4, title: "TOPIC | REFUND 👨🏻‍💻", username: "@topic_refund", url: "https://t.me/telegram" },
  { id: 5, title: "BOGY REFUND", username: "@bogy_refund", url: "https://t.me/telegram" },
  { id: 6, title: "Shark | Skup 🦈💸", username: "@shark_skup", url: "https://t.me/telegram" },
  { id: 7, title: "Santa Refund", username: "@santa_refund", url: "https://t.me/telegram" },
  { id: 8, title: "𝘽𝘼𝙍𝙏 𝙍3𝙁𝙐𝙉𝘿", username: "@bart_refund", url: "https://t.me/telegram" },
  { id: 9, title: "KIZARU DROP CHAT ☕️", username: "@kizaru_drop", url: "https://t.me/telegram" },
  { id: 10, title: "Buzik Refund 🇨🇳", username: "@buzik_refund", url: "https://t.me/telegram" },
  { id: 11, title: "KRM SERVICE", username: "@krm_service", url: "https://t.me/telegram" },
];

// --- АНИМАЦИИ ---
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export default function Home() {
  const [tg, setTg] = useState<any>(null);
  const [subscribed, setSubscribed] = useState<Record<number, boolean>>({});

  useEffect(() => {
    // Безопасное обращение к window.Telegram
    console.log("App mounted");if (typeof window !== "undefined" && (window as any).Telegram?.WebApp) {
      const webApp = (window as any).Telegram.WebApp;
      webApp.expand();
      webApp.ready();
      // Обернуто в try/catch, так как setHeaderColor может не поддерживаться старыми клиентами
      try {
        webApp.setHeaderColor("#000000");
      } catch (e) {
        console.warn("setHeaderColor not supported", e);
      }
      setTg(webApp);
    }
  }, []);

  const handleHaptic = (style: "light" | "medium" | "heavy" | "rigid" | "soft" = "medium") => {
    if (tg?.HapticFeedback) {
      tg.HapticFeedback.impactOccurred(style);
    }
  };

  const openTgLink = (url: string) => {
    handleHaptic("light");
    if (tg?.openTelegramLink) {
      tg.openTelegramLink(url);
    } else {
      window.open(url, "_blank");
    }
  };

  const openWebLink = (url: string) => {
    handleHaptic("light");
    if (tg?.openLink) {
      tg.openLink(url);
    } else {
      window.open(url, "_blank");
    }
  };

  const handleSubscribeClick = (id: number, url: string) => {
    openTgLink(url);
    // Имитация смены стейта после перехода
    setTimeout(() => {
      setSubscribed(prev => ({ ...prev, [id]: true }));
    }, 2000);
  };

  const scrollToSubscribe = () => {
    handleHaptic("rigid");
    document.getElementById("subscribe-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className="min-h-screen bg-black text-white relative pb-24">
      {/* Background Parallax Blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[30%] bg-blue-600/20 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[40%] bg-emerald-600/10 blur-[120px] rounded-full mix-blend-screen" />
      </div>

      <div className="relative z-10 max-w-md mx-auto px-5 pt-8 space-y-10">
        
        {/* HERO SECTION */}
        <motion.section 
          initial="hidden" animate="visible" variants={staggerContainer}
          className="text-center pt-4"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium mb-6 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Event
          </motion.div>
          <motion.h1 variants={fadeUp} className="text-[34px] leading-tight font-bold tracking-tight mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-white to-white/60">
              Грандиозный Розыгрыш
            </span>
            <br />от 10 Сервисов
          </motion.h1>
          <motion.p variants={fadeUp} className="text-[15px] text-white/50 leading-relaxed mb-8 px-4 font-medium">
            50 призовых мест. Денежные призы, доступы в комьюнити, сервисы, консультации и бонусы для активных участников.
          </motion.p>
          <motion.button 
            variants={fadeUp}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToSubscribe}
            className="w-full py-4 rounded-2xl bg-white text-black font-semibold text-lg flex items-center justify-center gap-2 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            🚀 Участвовать
          </motion.button>
        </motion.section>

        {/* СТАТИСТИКА */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 gap-3">
          <motion.div variants={fadeUp} className="glass-panel p-4 rounded-3xl flex flex-col items-center justify-center text-center gap-2">
            <Users className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-xl font-bold">12,450</div>
              <div className="text-[11px] text-white/40 uppercase font-semibold tracking-wider">Участников</div>
            </div>
          </motion.div>
          <motion.div variants={fadeUp} className="glass-panel p-4 rounded-3xl flex flex-col items-center justify-center text-center gap-2">
            <Gift className="w-6 h-6 text-purple-400" />
            <div>
              <div className="text-xl font-bold">50</div>
              <div className="text-[11px] text-white/40 uppercase font-semibold tracking-wider">Призовых мест</div>
            </div>
          </motion.div>
        </motion.section>

        {/* ПРИЗЫ */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
          <motion.h2 variants={fadeUp} className="text-xl font-bold px-2">🏆 Призовой фонд</motion.h2>
          
          {/* ТОП Призы (Золотой блок) */}
          <motion.div variants={fadeUp} className="glass-panel-gold rounded-3xl p-5 space-y-4">
            <div className="text-xs font-bold text-yellow-500/80 uppercase tracking-widest mb-2">Финансовые призы</div>
            {[
              { place: "🥇 1 место", prize: "$100" },
              { place: "🥈 2 место", prize: "$100" },
              { place: "🥉 3 место", prize: "$75" }
            ].map((p, i) => (
              <div key={i} className="flex justify-between items-center bg-black/20 p-4 rounded-2xl border border-yellow-500/10">
                <span className="font-semibold text-[15px]">{p.place}</span>
                <span className="font-bold text-lg text-yellow-400 font-mono tracking-tighter">{p.prize}</span>
              </div>
            ))}
          </motion.div>

          {/* Приватные комьюнити */}
          <motion.div variants={fadeUp} className="glass-panel rounded-3xl p-5">
            <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Доступы (1 месяц)</div>
            <div className="grid grid-cols-2 gap-2">
              {['David Ustim', 'Барбер', 'Bogi', 'Santa', 'Бузик'].map((name, i) => (
                <div key={i} className="bg-white/[0.03] border border-white/[0.05] p-3 rounded-2xl flex items-center gap-2">
                  <span className="text-lg">🎁</span>
                  <span className="text-[13px] font-medium">{name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Практические призы */}
          <motion.div variants={fadeUp} className="glass-panel rounded-3xl p-5">
            <div className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">Практические призы</div>
            <div className="space-y-2">
              {[
                "Приемка от Кизару", "Аккаунты под инвойс от 7007", "Трофейные Skechers от 7007",
                "FTID / LIT / RTS (КРМ)", "Прозвон от Shark", "Отрисовка от BART", "Консультация TOPIC", "Ключи 9Proxy (24-50 место)"
              ].map((prize, i) => (
                <div key={i} className="flex items-center gap-3 bg-white/[0.02] border border-white/[0.03] p-3.5 rounded-2xl">
                  <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sm shrink-0">🎁</div>
                  <span className="text-[14px] font-medium leading-tight">{prize}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.section>

        {/* ШАГИ УЧАСТИЯ */}
        <motion.section id="subscribe-section" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
          <motion.h2 variants={fadeUp} className="text-xl font-bold px-2">📌 Как участвовать</motion.h2>

          {/* ШАГ 1: ПОДПИСКИ */}
          <motion.div variants={fadeUp} className="glass-panel rounded-3xl p-5 space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">1</div>
              <h3 className="font-semibold text-lg">Подписки</h3>
            </div>
            <p className="text-[13px] text-white/50 mb-4">Подпишитесь на все проекты спонсоров. Проверка выполняется менеджерами вручную.</p>
            
            <div className="space-y-2.5">
              {CHANNELS.map((ch) => {
                const isSubbed = subscribed[ch.id];
                return (
                  <div key={ch.id} className="flex items-center justify-between bg-white/[0.03] border border-white/[0.05] p-2.5 rounded-2xl pr-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center text-white/50">
                        {ch.title.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold">{ch.title}</span>
                        <span className="text-[11px] text-white/40">{ch.username}</span>
                      </div>
                    </div>
                    <motion.button 
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleSubscribeClick(ch.id, ch.url)}
                      className={`px-4 py-2 rounded-full text-[12px] font-bold transition-colors ${
                        isSubbed ? 'bg-emerald-500/20 text-emerald-400' : 'bg-white text-black'
                      }`}
                    >
                      {isSubbed ? 'Проверяется ⏳' : 'Подписаться'}
                    </motion.button>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* ШАГ 2, 3, 4 */}
          <motion.div variants={fadeUp} className="grid gap-3">
            <div className="glass-panel rounded-3xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">2</div>
                <h3 className="font-semibold">Заполните форму</h3>
              </div>
              <motion.button whileTap={{ scale: 0.98 }} onClick={() => openWebLink("https://google.com/forms")} className="w-full py-3.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.12] border border-white/10 font-semibold text-[14px] flex items-center justify-center gap-2">
                <ExternalLink className="w-4 h-4" /> Заполнить форму
              </motion.button>
            </div>

            <div className="glass-panel rounded-3xl p-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">3</div>
                <h3 className="font-semibold">Отправьте «РЕФ ССЫЛКА»</h3>
              </div>
              <motion.button whileTap={{ scale: 0.98 }} onClick={() => openTgLink("https://t.me/your_bot_username")} className="w-full py-3.5 rounded-xl bg-[#2AABEE] hover:bg-[#2298D6] font-semibold text-[14px] flex items-center justify-center gap-2 text-white">
                <MessageCircle className="w-4 h-4" /> Написать боту
              </motion.button>
            </div>
          </motion.div>
        </motion.section>

        {/* РЕФЕРАЛЬНАЯ ПРОГРАММА */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="space-y-4">
          <motion.div variants={fadeUp} className="glass-panel rounded-3xl p-6 relative overflow-hidden">
            <div className="absolute right-[-20%] top-[-20%] w-[50%] h-[50%] bg-purple-500/20 blur-[80px] rounded-full" />
            
            <div className="flex items-center gap-2 mb-2">
              <UserPlus className="w-5 h-5 text-purple-400" />
              <h2 className="text-xl font-bold">Реферальная система</h2>
            </div>
            <p className="text-[13px] text-white/50 mb-6">Приглашайте друзей и забирайте гарантированные прокси от 9Proxy.</p>

            <div className="space-y-5">
              {/* Progress Bar (Visual Example) */}
              <div className="space-y-2">
                <div className="flex justify-between text-[12px] font-semibold">
                  <span className="text-white">Текущий прогресс</span>
                  <span className="text-purple-400">0 / 20</span>
                </div>
                <div className="h-3 w-full bg-white/10 rounded-full overflow-hidden p-0.5">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full w-[15%]" />
                </div>
              </div>

              <div className="space-y-2">
                {[
                  { target: "5 приглашенных", reward: "3 Proxy" },
                  { target: "10 приглашенных", reward: "6 Proxy" },
                  { target: "20 приглашенных", reward: "15 Proxy" }
                ].map((tier, i) => (
                  <div key={i} className="flex justify-between items-center bg-white/[0.02] border border-white/[0.05] p-3.5 rounded-2xl">
                    <span className="text-[14px] font-medium">{tier.target}</span>
                    <span className="font-bold text-[13px] text-purple-300 bg-purple-500/20 px-3 py-1 rounded-lg">{tier.reward}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* ПРЕДУПРЕЖДЕНИЕ */}
        <motion.section initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="pb-8">
          <motion.div variants={fadeUp} className="glass-panel-red rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <ShieldAlert className="w-5 h-5 text-red-400" />
              <h2 className="text-lg font-bold text-red-100">Важные правила</h2>
            </div>
            <ul className="space-y-3">
              {[
                "Учитываются только реальные участники",
                "За накрутку — моментальное исключение",
                "За отписку от спонсоров — исключение",
                "Выполнение условий проверяется вручную"
              ].map((rule, i) => (
                <li key={i} className="flex items-start gap-3 text-[13px] text-red-200/80 leading-snug">
                  <span className="text-red-500 mt-0.5">⚠️</span>
                  {rule}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.section>

      </div>
    </main>
  );
}