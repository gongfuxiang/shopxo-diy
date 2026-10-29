/** DIY 预览：商品横向列表自动滚动 */

export type GoodsAutoScrollOpts = {
    enabled: boolean;
    /** 间隔秒 */
    interval_s: number;
    /** 动画毫秒 */
    duration_ms: number;
    /** 步进额外间距（商品间距） */
    gap?: number;
    fallback_step?: number;
};

const animate_scroll_left = (el: HTMLElement, to: number, duration: number) => {
    const from = el.scrollLeft;
    const dist = to - from;
    if (!dist) return;
    if (!(duration > 0)) {
        el.scrollLeft = to;
        return;
    }
    const start = performance.now();
    const run = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        el.scrollLeft = from + dist * t;
        if (t < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
};

/**
 * 在 root 下按 selector 找滚动容器，开启后按间隔步进滚动。
 * 返回停止函数；关闭或重绑前先调用。
 */
export const start_goods_auto_scroll = (
    root: HTMLElement | null | undefined,
    selector: string,
    opts: GoodsAutoScrollOpts
): (() => void) => {
    const timers: ReturnType<typeof setInterval>[] = [];
    const stop = () => {
        timers.forEach((id) => clearInterval(id));
        timers.length = 0;
    };
    if (!root || !opts.enabled) return stop;

    const interval_ms = Math.max(1, Number(opts.interval_s) || 3) * 1000;
    const duration = Math.max(0, Number(opts.duration_ms) || 400);
    const gap = Number.isFinite(Number(opts.gap)) ? Number(opts.gap) : 8;
    const fallback = Number(opts.fallback_step) || 64;

    root.querySelectorAll(selector).forEach((node) => {
        const box = node as HTMLElement;
        const tick = () => {
            const max = box.scrollWidth - box.clientWidth;
            if (max <= 1) return;
            const item = box.querySelector('.goods-item') as HTMLElement | null;
            const step = (item?.offsetWidth || fallback) + gap;
            const next = box.scrollLeft + step;
            const target = next >= max - 1 ? 0 : next;
            animate_scroll_left(box, target, duration);
        };
        timers.push(setInterval(tick, interval_ms));
    });

    return stop;
};
