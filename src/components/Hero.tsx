'use client'
import { useEffect } from 'react';

export const Hero = () => {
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
        <section className="relative text-center py-20 px-6">
            <div id="fl" className="absolute inset-0 pointer-events-none overflow-hidden"></div>
            <h1 className="font-['Unbounded'] text-5xl font-black mb-6 text-white uppercase">ГРАНДИОЗНЫЙ <br/><span className="text-[#D4A000]">РОЗЫГРЫШ</span></h1>
            <p className="text-[#888] max-w-lg mx-auto mb-10 text-lg">Масштабный движ с большим количеством мест. Это система наград, где шанс есть у каждого.</p>
        </section>
    );
};