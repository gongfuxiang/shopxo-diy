/** 商品详情 DIY 预览相册，文件在后端 static/diy/images/goods */
const GOODS_SAMPLE_PHOTOS = [
    '/static/diy/images/goods/goods-photo1.jpg',
    '/static/diy/images/goods/goods-photo2.jpg',
    '/static/diy/images/goods/goods-photo3.jpg',
];

export const goods_sample_photos = (host = '') => GOODS_SAMPLE_PHOTOS.map((path) => `${host || ''}${path}`);

export type GoodsHeroSlide = { kind: 'video'; poster: string } | { kind: 'image'; url: string };

/** 预览轮播：第一页是示例视频，后面是示例图。direction 为 vertical 时上下滑 */
export const use_goods_photo_carousel = (host: () => string, direction: () => string = () => 'horizontal') => {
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
        if (direction() === 'vertical') {
            return `transform:translateY(-${shift}%);flex-direction:column;`;
        }
        return `transform:translateX(-${shift}%);flex-direction:row;`;
    });
    let timer: ReturnType<typeof setInterval> | undefined;

    onMounted(() => {
        timer = setInterval(() => {
            go_slide(photo_index.value + 1);
        }, 2800);
    });
    onBeforeUnmount(() => {
        if (timer) {
            clearInterval(timer);
        }
    });

    return { photos, slides, photo_index, track_style, go_slide };
};
