/** 商品详情 DIY 预览相册，文件在后端 static/diy/images/goods */
const GOODS_SAMPLE_PHOTOS = [
    '/static/diy/images/goods/goods-photo1.jpg',
    '/static/diy/images/goods/goods-photo2.jpg',
    '/static/diy/images/goods/goods-photo3.jpg',
];

export const goods_sample_photos = (host = '') => GOODS_SAMPLE_PHOTOS.map((path) => `${host || ''}${path}`);

export type GoodsHeroSlide = { kind: 'video'; poster: string } | { kind: 'image'; url: string };

type CarouselOptions = {
    /** 自动轮播间隔毫秒 */
    interval_ms?: () => number;
    /** 切换动画毫秒 */
    duration_ms?: () => number;
    /** 是否自动轮播 */
    enabled?: () => boolean;
};

/** 预览轮播：第一页是示例视频，后面是示例图。direction 为 vertical 时上下滑 */
export const use_goods_photo_carousel = (
    host: () => string,
    direction: () => string = () => 'horizontal',
    options: CarouselOptions = {},
) => {
    const photos = computed(() => goods_sample_photos(host()));
    const slides = computed<GoodsHeroSlide[]>(() => {
        const imgs = photos.value;
        return [{ kind: 'video', poster: imgs[0] || '' }, ...imgs.map((url) => ({ kind: 'image' as const, url }))];
    });
    const photo_index = ref(0);
    const go_slide = (index: number) => {
        const total = slides.value.length || 1;
        const next = Number(index);
        photo_index.value = Number.isFinite(next) ? ((next % total) + total) % total : 0;
    };
    const track_style = computed(() => {
        const shift = photo_index.value * 100;
        const dur = Number(options.duration_ms?.());
        const ms = Number.isFinite(dur) && dur > 0 ? Math.round(dur) : 450;
        const transition = `transition:transform ${ms}ms ease;`;
        if (direction() === 'vertical') {
            return `${transition}transform:translateY(-${shift}%);flex-direction:column;`;
        }
        return `${transition}transform:translateX(-${shift}%);flex-direction:row;`;
    });
    let timer: ReturnType<typeof setInterval> | undefined;

    const clear_timer = () => {
        if (timer) {
            clearInterval(timer);
            timer = undefined;
        }
    };
    const start_timer = () => {
        clear_timer();
        if (options.enabled && !options.enabled()) {
            return;
        }
        const raw = Number(options.interval_ms?.());
        const ms = Number.isFinite(raw) && raw > 0 ? Math.round(raw) : 2800;
        timer = setInterval(() => {
            go_slide(photo_index.value + 1);
        }, ms);
    };

    onMounted(() => {
        start_timer();
    });
    onBeforeUnmount(() => {
        clear_timer();
    });
    watch(
        () => [options.interval_ms?.(), options.enabled?.()] as const,
        () => {
            start_timer();
        },
    );

    return { photos, slides, photo_index, track_style, go_slide };
};
