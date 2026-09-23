import { get_math } from '@/utils';
import defaultCommon from './index';
import commonTop from './common-top';

export type MyServiceItem = {
    id: string;
    title: string;
    img: uploadList[];
    icon: string;
    link: object;
};

interface DefaultMyService {
    content: {
        content_top: object;
        /** 0样式一(宫格) 1样式二(列表) */
        theme: string;
        /** 是否显示标题 */
        title_show: string;
        title: string;
        /** 样式一每行数量 */
        column: number;
        /** 列表右侧箭头（样式二） */
        arrow_show: string;
        service_list: MyServiceItem[];
    };
    style: {
        title_color: string;
        title_size: number;
        item_color: string;
        item_size: number;
        icon_size: number;
        icon_radius: number;
        /** 图标字体颜色（上传图时不影响） */
        icon_color: string;
        /** 服务项内边距（上下左右） */
        item_padding: paddingStyle;
        arrow_color: string;
        arrow_size: number;
        divider_color: string;
        /** 列表分割线高度（厚度） */
        divider_height: number;
        /** 列表分割线边距（左右控制宽度，与会员横线一致） */
        divider_margin: marginStyle;
        content_color_list: color_list[];
        content_direction: string;
        content_background_img: uploadList[];
        content_background_img_style: string;
        content_radius: number;
        content_padding: paddingStyle;
        common_style: object;
    };
}

const default_icons = ['gift', 'address', 'historical-records', 'membership-linear', 'collect', 'points-terse', 'transfer', 'gift-fine', 'share', 'cash'];

const default_titles = ['我的优惠券', '我的地址', '我的足迹', '我的等级', '我的收藏', '我的积分', '我的余额', '礼品卡', '我的推广', '消费收益'];

const default_list = (): MyServiceItem[] =>
    default_titles.map((title, index) => ({
        id: get_math(),
        title,
        img: [],
        icon: default_icons[index] || 'setup',
        link: {},
    }));

const defaultMyService: DefaultMyService = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        title_show: '1',
        title: '我的服务',
        column: 4,
        arrow_show: '1',
        service_list: default_list(),
    },
    style: {
        title_color: 'rgba(51, 51, 51, 1)',
        title_size: 15,
        item_color: 'rgba(51, 51, 51, 1)',
        item_size: 12,
        icon_size: 28,
        icon_radius: 0,
        icon_color: 'rgba(51, 51, 51, 1)',
        item_padding: {
            padding: 16,
            padding_top: 16,
            padding_bottom: 16,
            padding_left: 8,
            padding_right: 8,
        },
        arrow_color: 'rgba(153, 153, 153, 1)',
        arrow_size: 12,
        divider_color: 'rgba(240, 240, 240, 1)',
        divider_height: 1,
        divider_margin: {
            margin: 0,
            margin_top: 0,
            margin_bottom: 0,
            margin_left: 0,
            margin_right: 0,
        },
        content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        content_direction: '90deg',
        content_background_img: [],
        content_background_img_style: '0',
        content_radius: 10,
        content_padding: {
            padding: 14,
            padding_top: 14,
            padding_bottom: 14,
            padding_left: 14,
            padding_right: 14,
        },
        common_style: {
            ...defaultCommon,
            padding: 12,
            padding_top: 12,
            padding_bottom: 12,
            padding_left: 12,
            padding_right: 12,
            color_list: [{ color: '', color_percentage: undefined }],
        },
    },
};

export default defaultMyService;
