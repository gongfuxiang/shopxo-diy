/** 商品详情 DIY 预览相册，文件在后端 static/diy/images/goods */
const GOODS_SAMPLE_PHOTOS = [
    '/static/diy/images/goods/goods-photo1.jpg',
    '/static/diy/images/goods/goods-photo2.jpg',
    '/static/diy/images/goods/goods-photo3.jpg',
];

export const goods_sample_photos = (host = '') => GOODS_SAMPLE_PHOTOS.map((path) => `${host || ''}${path}`);

/** 预览轮播：三张示例图循环滑动。direction 为 vertical 时上下滑，对应小程序 swiper vertical */
export const use_goods_photo_carousel = (host: () => string, direction: () => string = () => 'horizontal') => {
    const photos = computed(() => goods_sample_photos(host()));
    const photo_index = ref(0);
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
            const total = photos.value.length || 1;
            photo_index.value = (photo_index.value + 1) % total;
        }, 2800);
    });
    onBeforeUnmount(() => {
        if (timer) {
            clearInterval(timer);
        }
    });

    return { photos, photo_index, track_style };
};
