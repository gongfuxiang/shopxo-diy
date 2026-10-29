<template>
    <div :style="style_container">
        <div :style="style_img_container">
            <!-- 样式一：顶部大图 + 缩略图规格 + 售价卡 -->
            <div v-if="theme === '0'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img" :style="hero_img_style">
                        <div class="hero-track" :style="track_style">
                            <div v-for="(slide, i) in slides" :key="i" class="hero-slide">
                                <goods-hero-video v-if="slide.kind === 'video'" :poster="video_poster_url || slide.poster"></goods-hero-video>
                                <image-empty v-else :model-value="slide.url" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                            </div>
                        </div>
                    </div>
                    <goods-hero-video-ctrls
                        v-if="photo_index === 0"
                        :pause-img="video_pause_img"
                        :pause-icon="video_pause_icon"
                        :sound-img="video_sound_img"
                        :sound-icon="video_sound_icon"
                        :btn-style="video_ctrl_btn_style"
                        :icon-color="video_ctrl_color"
                        :icon-size="video_ctrl_size"
                        :gap="video_ctrl_gap"
                    ></goods-hero-video-ctrls>
                    <div v-if="show_hero_dots" class="hero-indicator" :class="indicator_box_class">
                        <goods-hero-switch
                            v-if="indicator_type === 'media'"
                            :index="photo_index"
                            :video-label="video_label"
                            :album-label="album_label"
                            :album-count="album_count"
                            show-video
                            :box-style="media_box_style"
                            :active-style="media_active_style"
                            :idle-style="media_idle_style"
                            @jump="go_slide"
                        ></goods-hero-switch>
                        <hero-indicator
                            v-else
                            :photos="slides"
                            :index="photo_index"
                            :type="indicator_type"
                            :align="indicator_align"
                            :direction="indicator_direction"
                            :active-color="dot_active_css"
                            :inactive-style="indicator_dot_style"
                            :num-style="indicator_num_style"
                        ></hero-indicator>
                    </div>
                    <div v-if="is_show('sku')" class="sku-thumbs hero-sku flex-row align-c gap-8" :style="`padding:0 ${pad_x}px;`">
                        <div
                            v-for="(item, index) in mock.sku_list"
                            :key="index"
                            class="thumb-item flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? `${thumb_active_style};${sku_img_box_style}` : sku_img_box_style"
                        >
                            <image-empty :model-value="photos[index % photos.length]" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                        </div>
                        <div class="sku-more flex-shrink nowrap" :style="sku_count_style">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                        </div>
                    </div>
                </div>
                <div v-if="show_retail_card" class="info-card" :style="card_overlap_style">
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :symbol-style="price_symbol_style"
                        :market-style="market_style"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="false"
                        :market-gap="market_price_gap"
                    />
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="title mt-10" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="show_retail_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                </div>
            </div>

            <!-- 样式二：顶部大图 + 横条规格 + 售价卡 -->
            <div v-else-if="theme === '1'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img" :style="hero_img_style">
                        <div class="hero-track" :style="track_style">
                            <div v-for="(slide, i) in slides" :key="i" class="hero-slide">
                                <goods-hero-video v-if="slide.kind === 'video'" :poster="video_poster_url || slide.poster"></goods-hero-video>
                                <image-empty v-else :model-value="slide.url" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                            </div>
                        </div>
                    </div>
                    <goods-hero-video-ctrls
                        v-if="photo_index === 0"
                        :pause-img="video_pause_img"
                        :pause-icon="video_pause_icon"
                        :sound-img="video_sound_img"
                        :sound-icon="video_sound_icon"
                        :btn-style="video_ctrl_btn_style"
                        :icon-color="video_ctrl_color"
                        :icon-size="video_ctrl_size"
                        :gap="video_ctrl_gap"
                    ></goods-hero-video-ctrls>
                    <div v-if="show_hero_dots" class="hero-indicator" :class="indicator_box_class">
                        <goods-hero-switch
                            v-if="indicator_type === 'media'"
                            :index="photo_index"
                            :video-label="video_label"
                            :album-label="album_label"
                            :album-count="album_count"
                            show-video
                            :box-style="media_box_style"
                            :active-style="media_active_style"
                            :idle-style="media_idle_style"
                            @jump="go_slide"
                        ></goods-hero-switch>
                        <hero-indicator
                            v-else
                            :photos="slides"
                            :index="photo_index"
                            :type="indicator_type"
                            :align="indicator_align"
                            :direction="indicator_direction"
                            :active-color="dot_active_css"
                            :inactive-style="indicator_dot_style"
                            :num-style="indicator_num_style"
                        ></hero-indicator>
                    </div>
                </div>
                <div v-if="is_show('sku') || show_retail_card" class="info-card" :style="card_overlap_style">
                    <div v-if="is_show('sku')" class="sku-bar flex-row align-c" :class="{ 'mb-10': show_retail_card }">
                        <div class="sku-bar-scroll flex-row align-c">
                            <div
                                v-for="(item, index) in mock.sku_bar"
                                :key="index"
                                class="sku-bar-item flex-row align-c flex-shrink"
                                :class="{ active: index === 0 }"
                                :style="index === 0 ? `${sku_bar_style};${sku_bar_active_style}` : sku_bar_style"
                            >
                                <div class="bar-thumb flex-shrink" :style="sku_bar_img_box_style">
                                    <image-empty :model-value="photos[index % photos.length]" fit="cover" :error-img-style="sku_bar_img_error_style"></image-empty>
                                </div>
                                <div class="nowrap" :style="index === 0 ? sku_active_text_style : sku_text_style">{{ item.name }}</div>
                            </div>
                        </div>
                        <div class="sku-bar-count flex-shrink nowrap flex-row align-c" :style="sku_count_style">
                            {{ mock.sku_count_short }}
                            <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                        </div>
                    </div>
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :symbol-style="price_symbol_style"
                        :market-style="market_style"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="false"
                        :market-gap="market_price_gap"
                    />
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="title mt-10" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="show_retail_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                </div>
            </div>

            <!-- 样式三：顶部大图 + 售价卡 + 底部图文规格 -->
            <div v-else-if="theme === '2'" class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img" :style="hero_img_style">
                        <div class="hero-track" :style="track_style">
                            <div v-for="(slide, i) in slides" :key="i" class="hero-slide">
                                <goods-hero-video v-if="slide.kind === 'video'" :poster="video_poster_url || slide.poster"></goods-hero-video>
                                <image-empty v-else :model-value="slide.url" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                            </div>
                        </div>
                    </div>
                    <goods-hero-video-ctrls
                        v-if="photo_index === 0"
                        :pause-img="video_pause_img"
                        :pause-icon="video_pause_icon"
                        :sound-img="video_sound_img"
                        :sound-icon="video_sound_icon"
                        :btn-style="video_ctrl_btn_style"
                        :icon-color="video_ctrl_color"
                        :icon-size="video_ctrl_size"
                        :gap="video_ctrl_gap"
                    ></goods-hero-video-ctrls>
                    <div v-if="show_hero_dots" class="hero-indicator" :class="indicator_box_class">
                        <goods-hero-switch
                            v-if="indicator_type === 'media'"
                            :index="photo_index"
                            :video-label="video_label"
                            :album-label="album_label"
                            :album-count="album_count"
                            show-video
                            :box-style="media_box_style"
                            :active-style="media_active_style"
                            :idle-style="media_idle_style"
                            @jump="go_slide"
                        ></goods-hero-switch>
                        <hero-indicator
                            v-else
                            :photos="slides"
                            :index="photo_index"
                            :type="indicator_type"
                            :align="indicator_align"
                            :direction="indicator_direction"
                            :active-color="dot_active_css"
                            :inactive-style="indicator_dot_style"
                            :num-style="indicator_num_style"
                        ></hero-indicator>
                    </div>
                </div>
                <div v-if="show_retail_card || is_show('sku')" class="info-card" :style="card_overlap_style">
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :symbol-style="price_symbol_style"
                        :market-style="market_style"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="false"
                        :market-gap="market_price_gap"
                    />
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="title mt-10" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="show_retail_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                    <div v-if="show_grid_sku_line" class="divider-h" :style="sku_divider_style"></div>
                    <div v-if="is_show('sku')" class="sku-grid flex-row align-start gap-12" :style="sku_block_style">
                        <div
                            v-for="(item, index) in mock.sku_grid"
                            :key="index"
                            class="sku-grid-item flex-col align-c flex-shrink"
                            :style="sku_grid_item_style"
                        >
                            <div
                                class="grid-thumb"
                                :class="{ active: index === 0 }"
                                :style="index === 0 ? `${grid_active_style};${sku_img_box_style}` : sku_img_box_style"
                            >
                                <image-empty :model-value="photos[index % photos.length]" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                            </div>
                            <div class="grid-name" :style="index === 0 ? sku_active_text_style : sku_text_style">{{ item.name }}</div>
                        </div>
                        <div class="sku-more sku-more-grid flex-row align-c flex-shrink nowrap" :style="`${sku_count_style};${sku_more_grid_style}`">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 样式四：大图浮层胶囊规格 + 售价卡 -->
            <div v-else-if="theme === '3'" class="goods-info theme3" :style="radius_css_var">
                <div class="hero re hero-tall">
                    <div class="hero-img" :style="hero_img_style">
                        <div class="hero-track" :style="track_style">
                            <div v-for="(slide, i) in slides" :key="i" class="hero-slide">
                                <goods-hero-video v-if="slide.kind === 'video'" :poster="video_poster_url || slide.poster"></goods-hero-video>
                                <image-empty v-else :model-value="slide.url" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                            </div>
                        </div>
                    </div>
                    <goods-hero-video-ctrls
                        v-if="photo_index === 0"
                        :pause-img="video_pause_img"
                        :pause-icon="video_pause_icon"
                        :sound-img="video_sound_img"
                        :sound-icon="video_sound_icon"
                        :btn-style="video_ctrl_btn_style"
                        :icon-color="video_ctrl_color"
                        :icon-size="video_ctrl_size"
                        :gap="video_ctrl_gap"
                    ></goods-hero-video-ctrls>
                    <div v-if="show_hero_dots" class="hero-indicator" :class="indicator_box_class">
                        <goods-hero-switch
                            v-if="indicator_type === 'media'"
                            :index="photo_index"
                            :video-label="video_label"
                            :album-label="album_label"
                            :album-count="album_count"
                            show-video
                            :box-style="media_box_style"
                            :active-style="media_active_style"
                            :idle-style="media_idle_style"
                            @jump="go_slide"
                        ></goods-hero-switch>
                        <hero-indicator
                            v-else
                            :photos="slides"
                            :index="photo_index"
                            :type="indicator_type"
                            :align="indicator_align"
                            :direction="indicator_direction"
                            :active-color="dot_active_css"
                            :inactive-style="indicator_dot_style"
                            :num-style="indicator_num_style"
                        ></hero-indicator>
                    </div>
                    <div v-if="is_show('sku')" class="float-sku flex-row align-c gap-8" :style="`padding:0 ${pad_x}px;`">
                        <div
                            v-for="(item, index) in mock.sku_float"
                            :key="index"
                            class="float-item flex-row align-c gap-6 flex-shrink"
                            :class="{ active: index === 0 }"
                            :style="index === 0 ? float_active_style : float_item_style"
                        >
                            <div class="float-thumb flex-shrink" :style="sku_img_box_style">
                                <image-empty :model-value="photos[index % photos.length]" fit="cover" :error-img-style="sku_img_error_style"></image-empty>
                            </div>
                            <div class="text-line-1" :style="index === 0 ? float_name_active_style : float_name_style">{{ item.name }}</div>
                        </div>
                        <div class="sku-more flex-shrink nowrap" :style="`${float_item_style};${sku_count_style}`">
                            {{ mock.sku_count_text }}
                            <icon name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                        </div>
                    </div>
                </div>
                <div v-if="show_retail_card" class="info-card" :style="card_overlap_style">
                    <price-block
                        :price-label="mock.price_label"
                        :price="mock.price"
                        :market-price="mock.market_price"
                        :price-label-style="price_label_style"
                        :price-style="price_style"
                        :symbol-style="price_symbol_style"
                        :market-style="market_style"
                        :show-label="is_show('price_label')"
                        :show-price="is_show('price')"
                        :show-market="is_show('market_price')"
                        :show-svip="false"
                        :market-gap="market_price_gap"
                    />
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="title mt-10" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="show_retail_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-10">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                </div>
            </div>

            <!-- 样式五：顶部大图 + 批发折扣 -->
            <div v-else class="goods-info" :style="radius_css_var">
                <div class="hero re">
                    <div class="hero-img" :style="hero_img_style">
                        <div class="hero-track" :style="track_style">
                            <div v-for="(slide, i) in slides" :key="i" class="hero-slide">
                                <goods-hero-video v-if="slide.kind === 'video'" :poster="video_poster_url || slide.poster"></goods-hero-video>
                                <image-empty v-else :model-value="slide.url" fit="cover" error-img-style="width:36%;max-width:140px;"></image-empty>
                            </div>
                        </div>
                    </div>
                    <goods-hero-video-ctrls
                        v-if="photo_index === 0"
                        :pause-img="video_pause_img"
                        :pause-icon="video_pause_icon"
                        :sound-img="video_sound_img"
                        :sound-icon="video_sound_icon"
                        :btn-style="video_ctrl_btn_style"
                        :icon-color="video_ctrl_color"
                        :icon-size="video_ctrl_size"
                        :gap="video_ctrl_gap"
                    ></goods-hero-video-ctrls>
                    <div v-if="show_hero_dots" class="hero-indicator" :class="indicator_box_class">
                        <goods-hero-switch
                            v-if="indicator_type === 'media'"
                            :index="photo_index"
                            :video-label="video_label"
                            :album-label="album_label"
                            :album-count="album_count"
                            show-video
                            :box-style="media_box_style"
                            :active-style="media_active_style"
                            :idle-style="media_idle_style"
                            @jump="go_slide"
                        ></goods-hero-switch>
                        <hero-indicator
                            v-else
                            :photos="slides"
                            :index="photo_index"
                            :type="indicator_type"
                            :align="indicator_align"
                            :direction="indicator_direction"
                            :active-color="dot_active_css"
                            :inactive-style="indicator_dot_style"
                            :num-style="indicator_num_style"
                        ></hero-indicator>
                    </div>
                </div>
                <div v-if="show_wholesale_card" class="info-card wholesale" :style="card_overlap_style">
                    <div v-if="is_show('title') || (is_show('tags') && tag_before)" class="wholesale-head" :style="is_show('title') ? title_style : ''">
                        <template v-if="is_show('tags') && tag_before">
                            <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                        </template>
                        <template v-if="is_show('title')">{{ mock.title }}</template>
                    </div>
                    <div v-if="is_show('brief')" class="brief" :style="brief_style">{{ mock.brief }}</div>
                    <div v-if="is_show('tags') && !tag_before" class="tags flex-row flex-wrap gap-6 mt-8">
                        <span v-for="(tag, i) in mock.tags" :key="i" class="tag" :style="tag_style">{{ tag }}</span>
                    </div>
                    <div v-if="is_show('price') || is_show('price_label') || is_show('market_price') || is_show('share') || is_show('collect')" class="price-action flex-row align-c jc-sb" :class="{ 'mt-12': is_show('title') || is_show('tags') }">
                        <div v-if="is_show('price') || is_show('price_label') || is_show('market_price')" class="flex-col" :style="market_gap_style">
                            <div v-if="is_show('price') || is_show('price_label')" class="flex-row align-c gap-8">
                                <span v-if="is_show('price_label')" class="member-tag" :style="member_tag_style">{{ mock.member_level }}</span>
                                <span v-if="is_show('price')" class="fw-b flex-row align-e">
                                    <span :style="price_symbol_style">¥</span>
                                    <span :style="wholesale_price_style">{{ mock.wholesale_price }}</span>
                                </span>
                            </div>
                            <div v-if="is_show('market_price')" class="line-through" :style="market_style">¥ {{ mock.wholesale_origin }}</div>
                        </div>
                        <div v-if="is_show('share') || is_show('collect')" class="actions flex-row gap-16">
                            <div v-if="is_show('share')" class="action-item flex-col align-c gap-2" :style="action_style">
                                <image-empty
                                    v-if="share_img"
                                    :model-value="share_img"
                                    fit="contain"
                                    :style="action_img_style"
                                    :error-img-style="action_img_error_style"
                                ></image-empty>
                                <icon v-else :name="share_icon" :size="String(action_icon_size)" :color="action_color_css"></icon>
                                <span>{{ share_text }}</span>
                            </div>
                            <div v-if="is_show('collect')" class="action-item flex-col align-c gap-2" :style="action_style">
                                <image-empty
                                    v-if="collect_img"
                                    :model-value="collect_img"
                                    fit="contain"
                                    :style="action_img_style"
                                    :error-img-style="action_img_error_style"
                                ></image-empty>
                                <icon v-else :name="collect_icon" :size="String(action_icon_size)" :color="action_color_css"></icon>
                                <span>{{ collect_text }}</span>
                            </div>
                        </div>
                    </div>
                    <div v-if="show_wholesale_meta_line" class="divider-h" :style="meta_divider_style"></div>
                    <div v-if="show_meta" class="meta flex-row jc-sb" :style="meta_style">
                        <span v-if="is_show('views')">浏览量: {{ mock.views }}</span>
                        <span v-if="is_show('stock')">库存: {{ mock.stock }}</span>
                        <span v-if="is_show('sales')">销量: {{ mock.sales }}</span>
                    </div>
                    <div v-if="show_wholesale_sku_line" class="divider-h" :style="sku_divider_style"></div>
                    <div v-if="is_show('sku')" class="sku-select flex-row align-c gap-8" :style="sku_block_style">
                        <div class="flex-shrink" :style="sku_title_style">规格</div>
                        <div class="flex-1 oh text-line-1" :style="sku_text_style">{{ mock.sku_select_text }}</div>
                        <icon class="flex-shrink" name="arrow-right" :size="String(sku_arrow_size)" :color="sku_arrow_color_css"></icon>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script setup lang="ts">
import { common_styles_computer, common_img_computer, gradient_computer, background_computer, padding_computer, margin_computer, radius_computer, border_computer } from '@/utils';
import { fill_corner_radius, old_padding, ensure_module_outer_padding } from '@/utils/common';
import { clear_goods_info_outer_padding_default, fill_goods_info_card_radius, goods_info_retail_field_show, goods_info_wholesale_field_show } from '@/config/const/goods-detail-info';
import { commonStore } from '@/store';
import { use_goods_photo_carousel } from '@/utils/goods-sample';
import GoodsHeroVideo from '@/components/common/goods-hero-video/index.vue';
import GoodsHeroVideoCtrls from '@/components/common/goods-hero-video-ctrls/index.vue';
import GoodsHeroSwitch from '@/components/common/goods-hero-switch/index.vue';
import PriceBlock from './components/price-block.vue';
import HeroIndicator from './hero-indicator.vue';
import { goods_info_indicator_positions } from '@/config/const/goods-detail-info';
import { indicator_color_value } from '@/config/const/goods-detail-photo';

const indicator_position_values = goods_info_indicator_positions.map((item) => item.value);
const legacy_positions: Record<string, string> = {
    'bottom-left': 'left-bottom',
    'bottom-center': 'center-bottom',
    'bottom-right': 'right-bottom',
    'top-left': 'left-top',
    'top-center': 'center-top',
    'top-right': 'right-top',
};
function normalize_indicator_position(pos: string, align: string) {
    if ((indicator_position_values as readonly string[]).includes(pos)) return pos;
    if (legacy_positions[pos]) return legacy_positions[pos];
    if (pos === 'right' || align === 'right') return 'right-center';
    return 'center-bottom';
}

const props = defineProps({
    value: {
        type: Object,
        default: () => ({}),
    },
});

const common_store = commonStore();
/** DIY 预览相册，真实商品图由后台下发 */
const { photos, slides, photo_index, track_style, go_slide } = use_goods_photo_carousel(
    () => common_store.common.config.attachment_host || '',
    () => (props.value?.content?.scroll_direction === 'vertical' ? 'vertical' : 'horizontal'),
    {
        enabled: () => props.value?.content?.is_roll != '0',
        interval_ms: () => {
            const n = Number(props.value?.content?.interval_time);
            return (Number.isFinite(n) && n > 0 ? n : 3) * 1000;
        },
        duration_ms: () => {
            const n = Number(props.value?.content?.scroll_duration);
            return Number.isFinite(n) && n > 0 ? n : 400;
        },
    },
);

/** DIY 预览 mock，真实商品数据由后台下发 */
const mock = {
    /** 预览主图数量；真实环境取商品相册长度 */
    hero_count: 3,
    price_label: '售价',
    price: '¥199.00',
    market_price: '¥299.00',
    title: '美的（Midea）电热水壶家用烧水壶小容量 0涂层 食品级304不锈钢 双层防烫 全钢无缝',
    brief: '食品级304不锈钢，双层防烫，1.5L小容量',
    views: '2560',
    stock: '1000',
    sales: '1000+',
    tags: ['活动标签', '商品标签'],
    sku_count_short: '共6款',
    sku_count_text: '6款可选',
    sku_bar: [{ name: '蓝色云朵' }, { name: '黄色小鸭' }],
    sku_select_text: '蓝色云朵、黄色小鸭',
    sku_list: [{}, {}, {}, {}],
    sku_grid: [
        { name: '蓝色云朵' },
        { name: '黄色小鸭' },
        { name: '粉色兔子' },
        { name: '绿色青蛙' },
    ],
    sku_float: [{ name: '蓝色云朵' }, { name: '黄色小鸭' }],
    member_level: '价格标签',
    wholesale_price: '12720.00',
    wholesale_origin: '15900.00',
};

const theme = ref('0');
const field_show = ref<string[]>([...goods_info_retail_field_show]);
const indicator_show = ref(true);
/** 至少两页才显示指示器，视频算一页 */
const show_hero_dots = computed(() => indicator_show.value && slides.value.length > 1);
const indicator_active_css = ref('');
const dot_active_css = computed(() => indicator_active_css.value || (theme.value === '4' ? discount_css.value : accent_css.value));
const is_show = (key: string) => field_show.value.includes(key);
const show_meta = computed(() => is_show('views') || is_show('stock') || is_show('sales'));
const show_retail_card = computed(
    () =>
        is_show('price') ||
        is_show('price_label') ||
        is_show('market_price') ||
        is_show('title') ||
        show_meta.value ||
        is_show('tags')
);
const show_wholesale_card = computed(
    () =>
        is_show('title') ||
        is_show('tags') ||
        show_meta.value ||
        is_show('price') ||
        is_show('price_label') ||
        is_show('market_price') ||
        is_show('share') ||
        is_show('collect') ||
        is_show('sku')
);
const pad_x = ref(14);
const content_radius = ref(16);
const card_margin_top = ref(0);
const hero_img_style = ref('height:auto;aspect-ratio:1 / 1;background:#f4fcff;');
const style_container = ref('');
const style_img_container = ref('');
const card_style = ref('');
const indicator_bottom = ref(20);
const radius_css_var = computed(
    () => `--gi-radius:${content_radius.value}px;--indicator-bottom:${indicator_bottom.value}px;--sku-img:${sku_img_size.value}px;`
);
/** 信息卡上叠主图，圆角区域由主图填满 */
const card_overlap_style = computed(() => {
    const r = content_radius.value;
    const top = card_margin_top.value - (r > 0 ? r : 0);
    return `${card_style.value};margin-top:${top}px;`;
});
const price_label_style = ref('');
const price_style = ref('');
const price_symbol_style = ref('color:#ff4d4f;font-size:14px;');
const market_style = ref('');
const market_price_gap = ref(8);
const market_gap_style = computed(() => `gap:${market_price_gap.value}px;`);
const title_style = ref('');
const brief_style = ref('');
const meta_style = ref('');
const meta_divider_style = ref('');
const sku_divider_style = ref('');
const sku_block_style = ref('');
const sku_title_style = ref('');
const tag_style = ref('');
const thumb_active_style = ref('');
const grid_active_style = ref('');
const sku_bar_style = ref('');
const sku_bar_active_style = ref('');
const sku_bar_img_box_style = ref('width:28px;height:28px;');
const sku_bar_img_error_style = ref('width:16px;');
const sku_text_style = ref('');
const sku_active_text_style = ref('');
const sku_count_style = ref('');
const sku_count_color_css = ref('#ff4d4f');
const sku_arrow_color_css = ref('#ff4d4f');
const sku_arrow_size = ref(12);
const sku_img_box_style = ref('width:44px;height:44px;');
const sku_img_size = ref(44);
const video_label = ref('视频');
const album_label = ref('图集');
const media_box_style = ref('background:rgba(0,0,0,0.45);border-radius:12px;padding:2px;');
const media_active_style = ref('background:#fff;color:#333;border-radius:10px;padding:2px 8px;');
const media_idle_style = ref('color:rgba(255,255,255,0.9);background:transparent;border-radius:10px;padding:2px 8px;');
const video_poster_url = ref('');
const video_pause_img = ref('');
const video_pause_icon = ref('player-pause');
const video_sound_img = ref('');
const video_sound_icon = ref('speaker');
const video_ctrl_btn_style = ref('background:rgba(0,0,0,0.45);border-radius:14px;padding:6px;box-sizing:border-box;');
const video_ctrl_color = ref('rgba(255,255,255,1)');
const video_ctrl_size = ref(14);
const video_ctrl_gap = ref(8);
function upload_url(list: unknown) {
    if (!Array.isArray(list) || !list.length) return '';
    const first = list[0] as any;
    return first?.url || first?.src || first?.images || '';
}
const album_count = computed(() => {
    const total = photos.value.length;
    if (!total) return '';
    if (photo_index.value <= 0) return String(total);
    const pos = Math.min(photo_index.value, total);
    return `${pos}/${total}`;
});
const sku_img_error_style = ref('width:60%;max-width:28px;');
const sku_grid_item_style = ref('width:44px;');
const sku_more_grid_style = ref('height:44px;');
const accent_css = ref('#ff4d4f');
const discount_css = ref('#ff4d4f');
const indicator_dot_style = ref('background:rgba(255,255,255,0.75);');
const indicator_num_style = ref('color:#fff;background:rgba(0,0,0,0.45);border-radius:10px;');
const indicator_type = ref('dot');
const indicator_position = ref('center-bottom');
const indicator_direction = ref('horizontal');
const indicator_align = computed(() => {
    if (indicator_position.value.startsWith('center')) return 'center';
    if (indicator_position.value.endsWith('top')) return 'left';
    if (indicator_position.value.endsWith('bottom')) return 'right';
    return 'center';
});
const indicator_box_class = computed(() => {
    const line = indicator_type.value === 'line';
    const vertical = indicator_direction.value === 'vertical';
    const center = indicator_position.value.startsWith('center');
    const side = center ? 'hcenter' : indicator_position.value.startsWith('right') ? 'right' : 'left';
    const along = indicator_position.value.endsWith('top') ? 'vtop' : indicator_position.value.endsWith('bottom') ? 'vbottom' : 'vcenter';
    const full_line = line && !vertical && center;
    return [`is-${side}`, `is-${along}`, { 'is-line': line && !full_line, 'is-line-full': full_line, 'is-vertical': vertical }];
});
const float_item_style = ref('');
const float_active_style = ref('');
const float_name_style = ref('');
const float_name_active_style = ref('');
const wholesale_price_style = ref('');
const member_tag_style = ref('');
const coupon_style = ref('');
const action_style = ref('');
const action_color_css = ref('#999');
const action_icon_size = ref(18);
const action_img_style = ref('width:18px;height:18px;');
const action_img_error_style = ref('width:12px;');
const share_text = ref('分享');
const share_icon = ref('share-circle');
const share_img = ref<any>(null);
const collect_text = ref('收藏');
const collect_icon = ref('collect');
const collect_img = ref<any>(null);
const divider_style = ref('background:rgba(247,247,247,1);');
const tag_before = ref(true);
const divider_show = ref(true);
const sku_divider_show = ref(true);
const has_retail_above_meta = computed(
    () => is_show('price') || is_show('price_label') || is_show('market_price') || is_show('title') || (is_show('tags') && tag_before.value)
);
const show_retail_meta_line = computed(() => divider_show.value && show_meta.value && has_retail_above_meta.value);
const has_wholesale_above_meta = computed(
    () => is_show('title') || is_show('tags') || is_show('price') || is_show('price_label') || is_show('market_price') || is_show('share') || is_show('collect')
);
const show_wholesale_meta_line = computed(() => divider_show.value && show_meta.value && has_wholesale_above_meta.value);
const show_wholesale_sku_line = computed(
    () => sku_divider_show.value && is_show('sku') && (show_meta.value || has_wholesale_above_meta.value)
);
const has_above_grid_sku = computed(
    () => is_show('price') || is_show('price_label') || is_show('market_price') || is_show('title') || is_show('tags') || show_meta.value
);
const show_grid_sku_line = computed(() => sku_divider_show.value && is_show('sku') && has_above_grid_sku.value);

watch(
    () => [props.value, common_store.header_occupy_height],
    () => {
        const newVal = props.value;
        const content = newVal?.content;
        const style = newVal?.style;
        if (content) {
            const t = String(content.theme ?? '0');
            theme.value = ['0', '1', '2', '3', '4'].includes(t) ? t : '0';
            const allow = new Set(
                (theme.value === '4' ? goods_info_wholesale_field_show : goods_info_retail_field_show).map(String)
            );
            if (Array.isArray(content.field_show)) {
                const had_coupons = content.field_show.map(String).includes('coupons');
                const raw = content.field_show
                    .map(String)
                    .map((k) => (k === 'origin_price' ? 'views' : k === 'tiers' ? 'title' : k === 'coupons' ? 'sku' : k));
                let filtered = raw.filter((k) => allow.has(k));
                if (theme.value === '4' && had_coupons && !filtered.includes('tags')) {
                    filtered = [...filtered, 'tags'];
                }
                if (theme.value === '4' && raw.includes('actions')) {
                    if (!filtered.includes('share')) filtered = [...filtered, 'share'];
                    if (!filtered.includes('collect')) filtered = [...filtered, 'collect'];
                    if (raw.includes('price') && !filtered.includes('price_label')) filtered = [...filtered, 'price_label'];
                    content.field_show = [...filtered];
                }
                if (theme.value === '4' && content.wholesale_meta_ready !== true && content.field_show.length > 0) {
                    const meta_keys = ['views', 'stock', 'sales'];
                    if (!meta_keys.some((k) => filtered.includes(k))) {
                        filtered = [...filtered, ...meta_keys];
                        content.field_show = [...new Set([...content.field_show.map(String), ...meta_keys])];
                    }
                    content.wholesale_meta_ready = true;
                }
                if (content.brief_ready !== '1') {
                    if (raw.length > 0 && !filtered.includes('brief')) {
                        filtered = [...filtered, 'brief'];
                        if (!content.field_show.map(String).includes('brief')) {
                            content.field_show.push('brief');
                        }
                    }
                    content.brief_ready = '1';
                }
                // 有数据但与当前风格完全不匹配时，回退默认；空数组表示刻意全关
                field_show.value =
                    raw.length > 0 && filtered.length === 0
                        ? theme.value === '4'
                            ? [...goods_info_wholesale_field_show]
                            : [...goods_info_retail_field_show]
                        : filtered;
            } else {
                field_show.value = theme.value === '4' ? [...goods_info_wholesale_field_show] : [...goods_info_retail_field_show];
            }
            indicator_show.value = content.indicator_show !== false;
            tag_before.value = content.tag_position !== 'row';
            divider_show.value = content.divider_show !== false;
            if (content.sku_divider_show == null || content.sku_divider_show === '') {
                content.sku_divider_show = content.divider_show !== false;
            }
            sku_divider_show.value = content.sku_divider_show !== false;
            const ind_type = String(content.indicator_type || 'dot');
            indicator_type.value = ['line', 'dot', 'number', 'media'].includes(ind_type) ? ind_type : 'dot';
            indicator_direction.value = ind_type === 'number' || ind_type === 'media' || content.indicator_direction !== 'vertical' ? 'horizontal' : 'vertical';
            indicator_position.value = normalize_indicator_position(String(content.indicator_position || ''), String(content.indicator_align || ''));
            video_label.value = content.indicator_video_text == null ? '视频' : String(content.indicator_video_text);
            album_label.value = content.indicator_album_text == null ? '图集' : String(content.indicator_album_text);
            video_poster_url.value = upload_url(content.video_poster_img);
            video_pause_img.value = upload_url(content.video_pause_img);
            video_pause_icon.value = content.video_pause_icon || 'player-pause';
            video_sound_img.value = upload_url(content.video_sound_img);
            video_sound_icon.value = content.video_sound_icon || 'speaker';
            share_text.value = String(content.share_text || '分享');
            if (content.share_icon === 'share' && content.share_icon_ready !== '1') {
                content.share_icon = 'share-circle';
            }
            if (!content.share_icon) {
                content.share_icon = 'share-circle';
            }
            if (content.share_icon_ready !== '1') {
                content.share_icon_ready = '1';
            }
            share_icon.value = String(content.share_icon);
            share_img.value = Array.isArray(content.share_img) && content.share_img.length > 0 ? content.share_img[0] : null;
            collect_text.value = String(content.collect_text || '收藏');
            collect_icon.value = String(content.collect_icon || 'collect');
            collect_img.value = Array.isArray(content.collect_img) && content.collect_img.length > 0 ? content.collect_img[0] : null;
        }
        if (style) {
            const old_orange = 'rgba(255, 140, 50, 1)';
            const main_red = 'rgba(255, 77, 79, 1)';
            (['accent_color', 'indicator_active_color', 'price_color', 'discount_color', 'member_tag_bg', 'coupon_bg'] as const).forEach((key) => {
                if (style[key] === old_orange) {
                    style[key] = main_red;
                }
            });
            clear_goods_info_outer_padding_default(style);
            const common_view = ensure_module_outer_padding(style.common_style, 0);
            style_container.value = common_styles_computer(common_view);
            style_img_container.value = common_img_computer(common_view);
            fill_goods_info_card_radius(style);
            const radius_box = style.content_radius;
            const radius = Math.max(Number(radius_box?.radius_top_left) || 0, Number(radius_box?.radius_top_right) || 0);
            const pad =
                style.content_padding && typeof style.content_padding === 'object'
                    ? style.content_padding
                    : { ...old_padding, padding: 14, padding_top: 14, padding_bottom: 14, padding_left: 14, padding_right: 14 };
            pad_x.value = Number(pad.padding_left) || 14;
            const color_list = style.content_color_list || [];
            const has_bg = Array.isArray(color_list) && color_list.some((c: color_list) => !!c?.color);
            const bg = has_bg
                ? gradient_computer({
                      color_list,
                      direction: style.content_direction || '90deg',
                  })
                : '';
            const bg_img = background_computer({
                background_img: style.content_background_img || [],
                background_img_style: style.content_background_img_style || '2',
            });
            const card_margin =
                style.content_margin && typeof style.content_margin === 'object' ? style.content_margin : { ...old_margin };
            card_margin_top.value = Number(card_margin.margin_top) || 0;
            card_style.value = `${bg}${bg_img}${radius_computer(radius_box)}overflow:hidden;${padding_computer(pad)};${margin_computer(card_margin)};--content-radius:${radius}px;`;
            content_radius.value = Number(radius) || 0;

            const height_mode = String(style.hero_height_mode || 'square');
            let hero_size = 'height:auto;aspect-ratio:1 / 1;';
            if (height_mode === 'screen') {
                const ratio = Number(style.hero_height_ratio);
                const percent = Number.isFinite(ratio) && ratio > 0 ? ratio : 50;
                const occupy = Number(common_store.header_occupy_height) || 0;
                hero_size =
                    occupy > 0
                        ? `height:calc((84.6rem - ${occupy}px) * ${percent} / 100);`
                        : `height:calc(84.6rem * ${percent} / 100);`;
            } else if (height_mode === 'custom' || height_mode === 'fixed') {
                const h = Number(style.hero_height);
                const height = Number.isFinite(h) && h > 0 ? Math.round(h) : 375;
                hero_size = `height:${height}px;`;
            }
            const hero_colors = style.hero_color_list;
            const has_hero_bg = Array.isArray(hero_colors) && hero_colors.some((c: color_list) => !!c?.color);
            const hero_bg = has_hero_bg
                ? gradient_computer({
                      color_list: hero_colors,
                      direction: style.hero_direction || '90deg',
                  })
                : Array.isArray(hero_colors)
                  ? ''
                  : 'background:#f4fcff;';
            fill_corner_radius(style, 'hero_radius', 0);
            hero_img_style.value = `${hero_size}${hero_bg}${radius_computer(style.hero_radius)}`;

            const price_c = style.accent_color || '#ff4d4f';
            accent_css.value = price_c;
            const sku_active = style.sku_active_color || '#ff4d4f';
            indicator_dot_style.value = `background:${indicator_color_value(style.indicator_color, 'rgba(255,255,255,0.75)')};`;
            const bottom = style.indicator_bottom == null ? 20 : Number(style.indicator_bottom);
            indicator_bottom.value = Number.isFinite(bottom) ? bottom : 20;
            indicator_active_css.value = style.indicator_active_color == null ? '' : String(style.indicator_active_color);
            const num_radius = style.indicator_num_radius == null ? 10 : Number(style.indicator_num_radius) || 0;
            const num_size = Number(style.indicator_num_size) > 0 ? Number(style.indicator_num_size) : 12;
            const num_pad =
                style.indicator_num_padding && typeof style.indicator_num_padding === 'object'
                    ? padding_computer(style.indicator_num_padding)
                    : 'padding:2px 8px;';
            indicator_num_style.value = `color:${indicator_color_value(style.indicator_num_color, '#fff')};background:${indicator_color_value(style.indicator_num_bg, 'rgba(0,0,0,0.45)')};border-radius:${num_radius}px;font-size:${num_size}px;${num_pad}`;
            fill_corner_radius(style, 'indicator_media_radius', 12);
            fill_corner_radius(style, 'indicator_media_active_radius', 10);
            if (!style.indicator_media_padding || typeof style.indicator_media_padding !== 'object') {
                style.indicator_media_padding = { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 2, padding_right: 2 };
            }
            if (!style.indicator_media_active_padding || typeof style.indicator_media_active_padding !== 'object') {
                style.indicator_media_active_padding = { padding: 2, padding_top: 2, padding_bottom: 2, padding_left: 8, padding_right: 8 };
            }
            if (style.indicator_media_border_is_show == null || style.indicator_media_border_is_show === '') {
                style.indicator_media_border_is_show = '0';
            }
            if (style.indicator_media_border_color == null) {
                style.indicator_media_border_color = 'rgba(255, 255, 255, 0.35)';
            }
            if (!style.indicator_media_border_style) {
                style.indicator_media_border_style = 'solid';
            }
            if (!style.indicator_media_border_size || typeof style.indicator_media_border_size !== 'object') {
                style.indicator_media_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
            }
            if (style.indicator_media_active_border_is_show == null || style.indicator_media_active_border_is_show === '') {
                style.indicator_media_active_border_is_show = '0';
            }
            if (style.indicator_media_active_border_color == null) {
                style.indicator_media_active_border_color = 'rgba(255, 255, 255, 1)';
            }
            if (!style.indicator_media_active_border_style) {
                style.indicator_media_active_border_style = 'solid';
            }
            if (!style.indicator_media_active_border_size || typeof style.indicator_media_active_border_size !== 'object') {
                style.indicator_media_active_border_size = { padding: 1, padding_top: 1, padding_right: 1, padding_bottom: 1, padding_left: 1 };
            }
            const media_border = border_computer({
                border_is_show: style.indicator_media_border_is_show,
                border_color: style.indicator_media_border_color,
                border_style: style.indicator_media_border_style,
                border_size: style.indicator_media_border_size,
            });
            const media_active_border = border_computer({
                border_is_show: style.indicator_media_active_border_is_show,
                border_color: style.indicator_media_active_border_color,
                border_style: style.indicator_media_active_border_style,
                border_size: style.indicator_media_active_border_size,
            });
            const media_size_n = Number(style.indicator_media_size);
            const media_size = Number.isFinite(media_size_n) && media_size_n > 0 ? media_size_n : 11;
            const media_active_size_n = Number(style.indicator_media_active_size);
            const media_active_size = Number.isFinite(media_active_size_n) && media_active_size_n > 0 ? media_active_size_n : media_size;
            const media_font = `font-size:${media_size}px;line-height:${Math.round(media_size * 1.45)}px;`;
            const media_active_font = `font-size:${media_active_size}px;line-height:${Math.round(media_active_size * 1.45)}px;`;
            media_box_style.value = `background:${indicator_color_value(style.indicator_media_bg, 'rgba(0,0,0,0.45)')};box-sizing:border-box;${radius_computer(style.indicator_media_radius)}${padding_computer(style.indicator_media_padding)}${media_border}`;
            media_active_style.value = `background:${indicator_color_value(style.indicator_media_active_bg, '#fff')};color:${indicator_color_value(style.indicator_media_active_color, '#333')};box-sizing:border-box;${media_active_font}${radius_computer(style.indicator_media_active_radius)}${padding_computer(style.indicator_media_active_padding)}${media_active_border}`;
            media_idle_style.value = `color:${indicator_color_value(style.indicator_media_color, 'rgba(255,255,255,0.9)')};background:transparent;box-sizing:border-box;${media_font}${radius_computer(style.indicator_media_active_radius)}${padding_computer(style.indicator_media_active_padding)}`;
            fill_corner_radius(style, 'video_ctrl_radius', 14);
            if (!style.video_ctrl_padding || typeof style.video_ctrl_padding !== 'object') {
                style.video_ctrl_padding = { padding: 6, padding_top: 6, padding_bottom: 6, padding_left: 6, padding_right: 6 };
            }
            video_ctrl_btn_style.value = `background:${indicator_color_value(style.video_ctrl_bg, 'rgba(0,0,0,0.45)')};${radius_computer(style.video_ctrl_radius)}${padding_computer(style.video_ctrl_padding)}box-sizing:border-box;`;
            video_ctrl_color.value = indicator_color_value(style.video_ctrl_color, 'rgba(255,255,255,1)');
            const ctrl_size = Number(style.video_ctrl_size);
            video_ctrl_size.value = Number.isFinite(ctrl_size) && ctrl_size > 0 ? ctrl_size : 14;
            const ctrl_gap = Number(style.video_ctrl_gap);
            video_ctrl_gap.value = Number.isFinite(ctrl_gap) ? ctrl_gap : 8;
            const price_label_pad =
                style.price_label_padding && typeof style.price_label_padding === 'object' ? padding_computer(style.price_label_padding) : '';
            price_label_style.value = `color:${style.price_label_color || '#ff4d4f'};font-size:${style.price_label_size || 11}px;${price_label_pad}`;
            const price_size = Number(style.price_size) || 22;
            price_style.value = `color:${price_c};font-size:${price_size}px;font-weight:bold;`;
            const symbol_size = Number(style.price_symbol_size) || 14;
            price_symbol_style.value = `color:${style.price_symbol_color || price_c};font-size:${symbol_size}px;`;
            market_style.value = `color:${style.market_price_color || '#999'};font-size:${style.market_price_size || 12}px;`;
            const market_gap = Number(style.market_price_gap);
            market_price_gap.value = Number.isFinite(market_gap) ? market_gap : 8;
            title_style.value = `color:${style.title_color || '#333'};font-size:${style.title_size || 14}px;font-weight:${style.title_weight || 'bold'};`;
            if (style.brief_color == null) {
                style.brief_color = 'rgba(153, 153, 153, 1)';
            }
            if (style.brief_size == null || style.brief_size === '') {
                style.brief_size = 12;
            }
            const brief_size = Number(style.brief_size) || 12;
            if (style.brief_gap == null || style.brief_gap === '') {
                style.brief_gap = 6;
            }
            const brief_gap = Number(style.brief_gap);
            brief_style.value = `color:${style.brief_color || 'rgba(153, 153, 153, 1)'};font-size:${brief_size}px;line-height:1.5;margin-top:${Number.isFinite(brief_gap) ? brief_gap : 6}px;`;
            if (style.meta_gap == null || style.meta_gap === '') {
                style.meta_gap = 8;
            }
            const meta_gap = Number(style.meta_gap);
            const meta_space = Number.isFinite(meta_gap) ? meta_gap : 8;
            meta_style.value = `color:${style.meta_color || '#999'};font-size:${style.meta_size || 11}px;margin-top:${divider_show.value ? 0 : meta_space}px;`;
            if (style.sku_title_color == null) {
                style.sku_title_color = style.meta_color || 'rgba(153, 153, 153, 1)';
            }
            if (style.sku_title_size == null) {
                style.sku_title_size = style.meta_size || 11;
            }
            sku_title_style.value = `color:${style.sku_title_color};font-size:${style.sku_title_size}px;`;
            const tag_radius =
                style.tag_radius && typeof style.tag_radius === 'object'
                    ? radius_computer(style.tag_radius)
                    : 'border-radius:3px;';
            const tag_pad =
                style.tag_padding && typeof style.tag_padding === 'object' ? padding_computer(style.tag_padding) : 'padding:2px 6px;';
            tag_style.value = `color:${style.tag_color || '#ff4d4f'};border:1px solid ${style.tag_border_color || style.tag_color || '#ff4d4f'};background:${style.tag_bg_color || '#fff'};font-size:${style.tag_size || 10}px;${tag_radius}${tag_pad}`;
            thumb_active_style.value = `border-color:${sku_active};`;
            grid_active_style.value = `box-shadow:inset 0 0 0 1.5px ${sku_active};`;
            sku_bar_style.value = `background:${style.sku_bg_color || '#f5f5f5'};`;
            sku_bar_active_style.value = `border-color:${sku_active};`;
            const bar_img = Math.max(22, Math.round((Number(style.sku_img_size) || 44) * 0.64));
            sku_bar_img_box_style.value = `width:${bar_img}px;height:${bar_img}px;`;
            sku_bar_img_error_style.value = `width:${Math.max(12, Math.round(bar_img * 0.55))}px;`;
            const sku_ts = style.sku_text_size || 12;
            const sku_as = style.sku_active_size || 12;
            sku_text_style.value = `color:${style.sku_text_color || '#333'};font-size:${sku_ts}px;`;
            sku_active_text_style.value = `color:${sku_active};font-size:${sku_as}px;`;
            const count_c = style.sku_count_color || '#ff4d4f';
            const count_s = style.sku_count_size || 11;
            sku_count_color_css.value = count_c;
            sku_count_style.value = `color:${count_c};font-size:${count_s}px;`;
            if (theme.value === '4') {
                if (!style.sku5_arrow_color) {
                    style.sku5_arrow_color = 'rgba(153, 153, 153, 1)';
                }
                sku_arrow_color_css.value = style.sku5_arrow_color;
            } else {
                sku_arrow_color_css.value = style.sku_arrow_color || count_c;
            }
            const arrow_s = Number(style.sku_arrow_size);
            sku_arrow_size.value = Number.isFinite(arrow_s) && arrow_s > 0 ? arrow_s : 12;
            const img_s = Number(style.sku_img_size) || 44;
            sku_img_size.value = img_s;
            sku_img_box_style.value = `width:${img_s}px;height:${img_s}px;`;
            sku_img_error_style.value = `width:${Math.max(14, Math.round(img_s * 0.55))}px;`;
            sku_grid_item_style.value = `width:${Math.max(img_s, Math.max(Number(sku_ts) || 12, Number(sku_as) || 12) * 4)}px;`;
            sku_more_grid_style.value = `height:${img_s}px;`;
            if (style.sku_float_bg === 'rgba(0, 0, 0, 0.22)' || style.sku_float_bg === 'rgba(0,0,0,0.22)') {
                style.sku_float_bg = 'rgba(0, 0, 0, 0.45)';
            }
            float_item_style.value = `background:${style.sku_float_bg || 'rgba(0,0,0,0.45)'};`;
            float_active_style.value = `background:${style.sku_float_active_bg || '#fff'};border:1px solid ${sku_active};`;
            float_name_style.value = `color:${style.sku_float_text_color || '#fff'};font-size:${sku_ts}px;`;
            float_name_active_style.value = `color:${sku_active};font-size:${sku_as}px;`;
            discount_css.value = style.discount_color || price_c;
            wholesale_price_style.value = `color:${price_c};font-size:${price_size}px;font-weight:bold;`;
            const member_radius =
                style.member_tag_radius && typeof style.member_tag_radius === 'object'
                    ? radius_computer(style.member_tag_radius)
                    : 'border-radius:4px;';
            const member_pad =
                style.member_tag_padding && typeof style.member_tag_padding === 'object'
                    ? padding_computer(style.member_tag_padding)
                    : 'padding:2px 6px;';
            member_tag_style.value = `background:${style.member_tag_bg || '#ff4d4f'};color:${style.member_tag_color || '#fff'};font-size:${style.member_tag_size || 10}px;${member_radius}${member_pad}`;
            coupon_style.value = `background:${style.coupon_bg || '#ff4d4f'};color:${style.coupon_color || '#fff'};font-size:${style.coupon_size || 10}px;`;
            action_color_css.value = style.action_color || '#999';
            action_style.value = `color:${action_color_css.value};font-size:${style.action_size || 10}px;`;
            action_icon_size.value = Number(style.action_icon_size) || 18;
            action_img_style.value = `width:${action_icon_size.value}px;height:${action_icon_size.value}px;`;
            action_img_error_style.value = `width:${Math.max(10, Math.round(action_icon_size.value * 0.6))}px;`;
            const light_line = 'rgba(247, 247, 247, 1)';
            if (!style.divider_color || style.divider_color === 'rgba(240, 240, 240, 1)' || style.divider_color === 'rgba(240,240,240,1)') {
                style.divider_color = light_line;
            }
            divider_style.value = `background:${style.divider_color};`;
            meta_divider_style.value = `background:${style.divider_color};margin:${meta_space}px 0;`;
            if (style.sku_divider_color == null || style.sku_divider_color === '') {
                style.sku_divider_color = style.divider_color || light_line;
            }
            if (style.sku_gap == null || style.sku_gap === '') {
                style.sku_gap = 12;
            }
            const sku_gap_num = Number(style.sku_gap);
            const sku_space = Number.isFinite(sku_gap_num) ? sku_gap_num : 12;
            sku_divider_style.value = `background:${style.sku_divider_color};margin:${sku_space}px 0;`;
            const sku_above = theme.value === '4' ? show_meta.value || has_wholesale_above_meta.value : has_above_grid_sku.value;
            sku_block_style.value = `margin-top:${sku_divider_show.value ? 0 : sku_above ? sku_space : 0}px;`;
        }
    },
    { immediate: true, deep: true }
);
</script>
<style lang="scss" scoped>
.goods-info {
    width: 100%;
}
.hero {
    width: 100%;
    background: #f5f5f5;
}
.hero-img {
    width: 100%;
    overflow: hidden;
    position: relative;
    :deep(.el-image) {
        width: 100%;
        height: 100%;
        border-radius: 0;
    }
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.hero-track {
    position: absolute;
    inset: 0;
    display: flex;
    height: 100%;
}
.hero-slide {
    flex: 0 0 100%;
    height: 100%;
    min-width: 0;
}
.hero-indicator {
    position: absolute;
    z-index: 2;
}
.hero-indicator.is-bottom {
    left: 0;
    right: 0;
    bottom: calc(68px + var(--indicator-bottom, 20px));
}
.hero:not(:has(.hero-sku)):not(:has(.float-sku)) .hero-indicator.is-bottom {
    /* 避开上叠信息卡，与卡片顶边留出空隙 */
    bottom: calc(var(--gi-radius, 16px) + var(--indicator-bottom, 20px));
}
.hero-indicator.is-top {
    left: 0;
    right: 0;
    top: var(--indicator-bottom, 20px);
}
.hero-indicator.is-left,
.hero-indicator.is-right {
    width: auto;
    left: auto;
    right: auto;
}
.hero-indicator.is-left {
    left: var(--indicator-bottom, 20px);
}
.hero-indicator.is-right {
    right: var(--indicator-bottom, 20px);
}
.hero-indicator.is-vtop {
    top: var(--indicator-bottom, 20px);
    bottom: auto;
    transform: none;
}
.hero-indicator.is-vcenter {
    top: 50%;
    bottom: auto;
    transform: translateY(-50%);
}
.hero-indicator.is-vbottom {
    top: auto;
    bottom: calc(var(--gi-radius, 16px) + var(--indicator-bottom, 20px));
    transform: none;
}
.hero-indicator.is-hcenter {
    left: 50%;
    right: auto;
    width: auto;
    transform: translateX(-50%);
}
.hero-indicator.is-hcenter.is-vcenter {
    transform: translate(-50%, -50%);
}
.hero-indicator.is-line-full {
    left: 0;
    right: 0;
    width: auto;
    transform: none;
}
.hero-indicator.is-vertical.is-line {
    top: 0;
    bottom: 0;
    width: auto;
    height: auto;
    transform: none;
}
.goods-info:has(.info-card) .hero-indicator.is-vertical.is-line {
    bottom: var(--gi-radius, 16px);
}
.goods-info:has(.hero-sku) .hero-indicator.is-vertical.is-line {
    bottom: calc(var(--gi-radius, 16px) + 52px);
}
.theme3 .hero:has(.float-sku) .hero-indicator.is-vertical.is-line {
    /* 浮层离卡片 14px，胶囊上下内边距 8px，再加规格图高度 */
    bottom: calc(var(--gi-radius, 16px) + 14px + 8px + var(--sku-img, 44px));
}
.hero-sku {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(var(--gi-radius, 16px) + 12px);
    z-index: 3;
}
.float-sku {
    position: absolute;
    left: 0;
    right: 0;
    bottom: calc(var(--gi-radius, 16px) + 14px);
    z-index: 3;
    align-items: stretch;
}
.theme3 .float-sku {
    bottom: calc(var(--gi-radius, 16px) + 14px);
}
.info-card {
    box-sizing: border-box;
    position: relative;
    z-index: 1;
    margin-top: 0;
}
.goods-info:has(.hero-sku) .hero-indicator.is-bottom,
.goods-info:has(.hero-sku) .hero-indicator.is-vbottom {
    bottom: calc(var(--gi-radius, 16px) + 52px + var(--indicator-bottom, 20px));
}
.theme3 .hero:has(.float-sku) .hero-indicator.is-bottom,
.theme3 .hero:has(.float-sku) .hero-indicator.is-vbottom {
    bottom: calc(var(--gi-radius, 16px) + 14px + 8px + var(--sku-img, 44px) + var(--indicator-bottom, 20px));
}
.theme3 .hero {
    margin-bottom: 0;
    background: transparent;
}
.thumb-item {
    border-radius: 6px;
    border: 1px solid transparent;
    overflow: hidden;
    background: #f4fcff;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
    box-sizing: border-box;
    &.active {
        border-width: 1px;
        border-style: solid;
    }
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.bar-thumb,
.float-thumb {
    border-radius: 4px;
    flex-shrink: 0;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.grid-thumb {
    border-radius: 6px;
    box-sizing: border-box;
    overflow: hidden;
    background: #f4fcff;
    :deep(.el-image),
    :deep(.image-slot) {
        width: 100%;
        height: 100%;
    }
}
.sku-bar-scroll {
    flex: 1;
    min-width: 0;
    gap: 8px;
    overflow: hidden;
}
.sku-bar-item {
    gap: 6px;
    padding: 3px 8px 3px 3px;
    border-radius: 6px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.sku-bar-count {
    margin-left: 10px;
}
.sku-more {
    font-size: 11px;
    line-height: 1.2;
}
.hero-sku .sku-more {
    display: flex;
    align-items: center;
    height: var(--sku-img, 44px);
    padding: 0 8px;
    border-radius: 6px;
    background: rgba(255, 255, 255, 0.92);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}
.float-sku .sku-more {
    display: flex;
    align-items: center;
    align-self: stretch;
    height: auto;
    padding: 4px 8px;
    border-radius: 8px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.sku-grid-item {
    gap: 6px;
}
.grid-name {
    width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: clip;
    text-align: center;
    line-height: 1.3;
}
.float-item {
    padding: 4px 8px;
    border-radius: 8px;
    max-width: 140px;
    border: 1px solid transparent;
    box-sizing: border-box;
}
.tag {
    padding: 2px 6px;
    border-radius: 3px;
    line-height: 1.4;
}
.brief {
    line-height: 1.5;
}
.title {
    line-height: 1.45;
    .tag {
        display: inline-block;
        vertical-align: middle;
        margin-right: 6px;
    }
}
.wholesale-head {
    line-height: 1.45;
    .tag {
        display: inline-block;
        vertical-align: middle;
        margin-right: 6px;
    }
}
.sku-select {
    min-width: 0;
}
.divider-h {
    height: 1px;
    margin: 4px 0 12px;
}
.wholesale-split {
    margin-top: 12px;
}
.member-tag {
    padding: 2px 6px;
    border-radius: 4px;
    line-height: 1.3;
}
.line-through {
    text-decoration: line-through;
}
.coupon-tag {
    padding: 3px 8px;
    border-radius: 4px;
}
.nowrap {
    white-space: nowrap;
}
.size-10 {
    font-size: 10px;
}
.size-11 {
    font-size: 11px;
}
</style>
