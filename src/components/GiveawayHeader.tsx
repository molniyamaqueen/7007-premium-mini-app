'use client'
import { useEffect } from 'react';

export const GiveawayHero = () => {
    useEffect(() => {
        const layer = document.getElementById('fl');
        const emojis = ['💰', '💵', '🪙', '💸', '💴', '💶'];
        const spawnCoin = () => {
            if (!layer) return;
            const el = document.createElement('div');
            el.style.cssText = `position:fixed;left:${Math.random() * 100}%;bottom:-40px;font-size:${18 + Math.random() * 16}px;animation:floatCoin ${9 + Math.random() * 7}s linear forwards;pointer-events:none;`;
            el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            layer.appendChild(el);
            setTimeout(() => el.remove(), 11000);
        };
        const interval = setInterval(spawnCoin, 700);
        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative text-center py-16 px-6 flex flex-col items-center overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(212,160,0,0.17)_0%,transparent_70%)]"></div>
            <div id="fl" className="absolute inset-0 pointer-events-none overflow-hidden z-0"></div>
            
            <div className="inline-block bg-[#D4A000]/10 border border-[#D4A000]/35 text-[#D4A000] text-[11px] px-6 py-1.5 rounded-full uppercase mb-6 z-10 font-['Unbounded'] tracking-widest">
                7007 Premium Giveaway
            </div>
            
            <h1 className="text-[48px] font-black mb-4 z-10 font-['Unbounded'] leading-[1.1]">
                7007 <br/><span className="text-[#D4A000]">Premium Pool</span>
            </h1>
            
            <p className="text-[#888] max-w-[440px] mb-10 z-10 leading-7 text-[17px]">
                Призовой фонд — 7007 USDT. Успей занять своё место в розыгрыше.
            </p>

            <div className="flex gap-3 justify-center z-10">
                <a href="https://t.me/+Mm8sKSg86kw1Mjcy" className="bg-gradient-to-br from-[#D4A000] to-[#F0C020] text-black px-8 py-4 rounded-xl font-black font-['Unbounded'] text-[12px] hover:scale-[1.04] transition-all">
                    Участвовать
                </a>
            </div>
        </section>
    );
};