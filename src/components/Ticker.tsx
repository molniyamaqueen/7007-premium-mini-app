'use client'
import { useEffect } from 'react';

export const Ticker = () => {
    useEffect(() => {
        const inner = document.getElementById('ticker-inner');
        const ticker = document.getElementById('ticker');
        if (inner && ticker && !ticker.querySelector('[aria-hidden="true"]')) {
            const clone = inner.cloneNode(true) as HTMLElement;
            clone.setAttribute('aria-hidden', 'true');
            ticker.appendChild(clone);
        }
    }, []);

    return (
        <div className="overflow-hidden border-t border-b border-white/[0.06] py-3 bg-[#090909]" id="ticker">
            <div className="flex animate-[ticker_28s_linear_infinite]" id="ticker-inner">
                 <div className="px-7 border-r border-[#ffffff0d] whitespace-nowrap text-[#666] text-[14px]">Возврат <span className="text-[#22C55E] font-bold">+€840</span> — MediaMarkt</div>
            </div>
        </div>
    );
};