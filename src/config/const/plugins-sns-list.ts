import defaultCommon from "./index";
import commonTop from './common-top';
import { cloneDeep } from "lodash";

interface defaultRealstore {
    content: {
        content_top: object;
        theme: string;
        carousel_col: number;
        images_col: number;
        data_type: string, 
        data_ids: string,
        data_list: string[];
        data_auto_list: string[];
        category_ids: string[], 
        number: number, 
        order_by_type: number, 
        order_by_rule:number, 
        keywords: string;
        is_reply: string;
        is_show: string[],
        cover_layout: string,
        title_display_method: string;
    };
    style: {
        ask_color_list: color_list[];
        ask_direction: string;
        ask_background_img_style: string;
        ask_background_img: uploadList[];
        ask_margin: marginStyle;
        ask_padding: paddingStyle;
        ask_radius: radiusStyle;
        content_img_width: number;
        content_img_height: number;
        content_spacing: number;
        content_outer_spacing: number;
        content_outer_height: number;
        ask_title_color: string;
        ask_title_typeface: string;
        ask_title_size: number;
        ask_like_color: string;
        ask_like_typeface: string;
        ask_like_size: number;
        ask_comment_color: string;
        ask_comment_typeface: string;
        ask_comment_size: number;
        ask_time_text_color: string;
        ask_time_text_typeface: string;
        ask_time_text_size: number;
        ask_time_color: string;
        ask_time_typeface: string;
        ask_time_size: number;
        ask_page_view_color: string;
        ask_page_view_typeface: string;
        ask_page_view_size: number;
        is_roll: string;
        interval_time: number;
        rolling_fashion: string;
        border_is_show: string,
        border_color: string,
        border_style: string,
        border_size: paddingStyle,
        // 阴影
        box_shadow_color: string;
        box_shadow_x: number;
        box_shadow_y: number;
        box_shadow_blur: number;
        box_shadow_spread: number;
        common_style: object;  
    };
}
const defaultRealstore: defaultRealstore = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        carousel_col: 1,
        images_col: 3,
        data_type: '0',
        data_ids: '', 
        data_list: [],
        data_auto_list: [],
        category_ids: [],
        number: 4, 
        order_by_type: 0, 
        order_by_rule: 0,
        keywords: '',
        is_reply: '',
        is_show: ['user', 'images', 'video', 'topic', 'goods', 'like', 'comment', 'page_view', 'detail', 'time_text'],
        title_display_method: '0',
        like_label_type: 'icon',
        like_label_text: '赞',
        like_label_icon: 'givealike-o',
        like_label_img: [],
        like_label_position: '1',
        comment_label_type: 'icon',
        comment_label_text: '评论',
        comment_label_icon: 'message-o',
        comment_label_img: [],
        comment_label_position: '1',
        page_view_label_type: 'icon',
        page_view_label_text: '浏览',
        page_view_label_icon: 'eye',
        page_view_label_img: [],
        page_view_label_position: '1',
        detail_label_type: 'icon',
        detail_label_text: '详情',
        detail_label_icon: 'detail',
        detail_label_img: [],
        goods_buy_label_type: 'text',
        goods_buy_label_text: '查看商品',
        goods_buy_label_icon: '',
        goods_buy_label_img: [],
        images_size_type: 'ratio',
        images_height: 80,
        images_width_ratio: 100,
        video_size_type: 'ratio',
        video_height: 80,
        video_width_ratio: 50,
    },
    style: {
        ask_color_list: [{ color: '#fff', color_percentage: undefined }],
        ask_direction: '90deg',
        ask_background_img_style: '2',
        ask_background_img: [],
        ask_margin: {
            margin: 0,
            margin_top: 0,
            margin_bottom: 0,
            margin_left: 0,
            margin_right: 0,
        },
        ask_padding: {
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        },
        ask_radius: {
            radius: 8,
            radius_top_left: 8,
            radius_top_right: 8,
            radius_bottom_left: 8,
            radius_bottom_right: 8,
        },
        content_img_width: 50,
        content_img_height: 50,
        content_spacing: 10,
        content_outer_spacing: 10,
        content_outer_height: 110,
        ask_title_color: '#333',
        ask_title_typeface: '400',
        ask_title_size: 14,
        title_content_spacing: 10,
        ask_user_color: '#333',
        ask_user_typeface: '400',
        ask_user_size: 14,
        user_avatar_size: 36,
        user_avatar_radius: {
            radius: 100,
            radius_top_left: 100,
            radius_top_right: 100,
            radius_bottom_left: 100,
            radius_bottom_right: 100,
        },
        ask_topic_color: '#2f86f6',
        ask_topic_typeface: '400',
        ask_topic_size: 12,
        topic_content_spacing: 10,
        topic_spacing: 8,
        images_content_spacing: 10,
        images_radius: {
            radius: 4,
            radius_top_left: 4,
            radius_top_right: 4,
            radius_bottom_left: 4,
            radius_bottom_right: 4,
        },
        images_spacing: 6,
        video_content_spacing: 10,
        video_radius: {
            radius: 6,
            radius_top_left: 6,
            radius_top_right: 6,
            radius_bottom_left: 6,
            radius_bottom_right: 6,
        },
        goods_bg_color: '#fafafa',
        goods_padding: {
            padding: 8,
            padding_top: 8,
            padding_bottom: 8,
            padding_left: 8,
            padding_right: 8,
        },
        goods_radius: {
            radius: 6,
            radius_top_left: 6,
            radius_top_right: 6,
            radius_bottom_left: 6,
            radius_bottom_right: 6,
        },
        goods_border_is_show: '1',
        goods_border_color: '#eeeeee',
        goods_border_style: 'solid',
        goods_border_size: {
            padding: 1,
            padding_top: 1,
            padding_right: 1,
            padding_bottom: 1,
            padding_left: 1,
        },
        goods_content_spacing: 10,
        goods_inner_spacing: 10,
        meta_content_spacing: 10,
        ask_goods_color: '#333',
        ask_goods_typeface: '400',
        ask_goods_size: 12,
        goods_img_size: 32,
        goods_img_radius: {
            radius: 4,
            radius_top_left: 4,
            radius_top_right: 4,
            radius_bottom_left: 4,
            radius_bottom_right: 4,
        },
        ask_goods_buy_color: '#666',
        ask_goods_buy_typeface: '400',
        ask_goods_buy_size: 11,
        ask_goods_buy_bg_color: '#ffffff',
        ask_goods_buy_padding: {
            padding: 4,
            padding_top: 2,
            padding_bottom: 2,
            padding_left: 8,
            padding_right: 8,
        },
        ask_goods_buy_radius: {
            radius: 100,
            radius_top_left: 100,
            radius_top_right: 100,
            radius_bottom_left: 100,
            radius_bottom_right: 100,
        },
        ask_goods_buy_border_is_show: '1',
        ask_goods_buy_border_color: '#dddddd',
        ask_goods_buy_border_style: 'solid',
        ask_goods_buy_border_size: {
            padding: 1,
            padding_top: 1,
            padding_right: 1,
            padding_bottom: 1,
            padding_left: 1,
        },
        ask_like_color: '#999',
        ask_like_typeface: '400',
        ask_like_size: 11,
        ask_like_label_color: '#999',
        ask_like_label_typeface: '400',
        ask_like_label_size: 11,
        ask_comment_color: '#999',
        ask_comment_typeface: '400',
        ask_comment_size: 11,
        ask_comment_label_color: '#999',
        ask_comment_label_typeface: '400',
        ask_comment_label_size: 11,
        ask_time_text_color: '#999',
        ask_time_text_typeface: '400',
        ask_time_text_size: 11,
        ask_time_color: '#999',
        ask_time_typeface: '400',
        ask_time_size: 11,
        ask_page_view_color: '#999',
        ask_page_view_typeface: '400',
        ask_page_view_size: 11,
        ask_page_view_label_color: '#999',
        ask_page_view_label_typeface: '400',
        ask_page_view_label_size: 11,
        ask_detail_label_color: '#999',
        ask_detail_label_typeface: '400',
        ask_detail_label_size: 11,
        // 是否滚动
        is_roll: '1',
        interval_time: 3,
        rolling_fashion: 'translation', // 滚动方式  translation 平移 cut-screen 切屏
        border_is_show: '0',
        border_color: '#eee',
        border_style: 'solid',
        border_size: {
            padding: 1,
            padding_top: 1,
            padding_right: 1,
            padding_bottom: 1,
            padding_left: 1,
        },
        // 阴影
        box_shadow_color: '',
        box_shadow_x: 0,
        box_shadow_y: 0,
        box_shadow_blur: 0,
        box_shadow_spread: 0,
        // 公共样式
        common_style: {
            ...defaultCommon,
            padding: 10,
            padding_top: 10,
            padding_bottom: 10,
            padding_left: 10,
            padding_right: 10,
        }
    },
};

export default defaultRealstore;
