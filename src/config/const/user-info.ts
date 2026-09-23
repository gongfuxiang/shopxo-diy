import defaultCommon from './index';
import commonTop from './common-top';
import { old_margin } from '@/utils/common';

/** 用户信息入口卡片 */
export type UserInfoEntrance = {
    id: string;
    title: string;
    desc: string;
    img: uploadList[];
    icon?: string;
    link: object;
};

interface DefaultUserInfo {
    content: {
        content_top: object;
        /** 样式：0样式一(原) 1样式二 2样式三 3样式四 4样式五 5样式六 */
        theme: string;
        config: string[];
        icon_setting: { id: string; img: uploadList[]; link: object; icon: string }[];
        /** 会员中心 / 积分商城 双入口（样式二~六） */
        entrance_list: UserInfoEntrance[];
        /** 入口布局：1一行一个 2一行两个 */
        entrance_layout: string;
        /** 入口图标位置：left | right */
        entrance_icon_position: string;
        /** 样式五右侧卡片（最多 1 个，空数组表示已删除） */
        side_list: UserInfoEntrance[];
    };
    style: {
        user_avatar_size: string;
        user_name_color: string;
        user_name_weight: string;
        user_name_size: number;
        number_code_color_list: color_list[];
        number_code_color: string;
        number_code_direction: string;
        number_code_weight: string;
        number_code_size: number;
        img_size: string;
        img_space: string;
        stats_name_color: string;
        stats_name_weight: string;
        stats_name_size: number;
        stats_number_color: string;
        stats_number_weight: string;
        stats_number_size: number;
        /** 入口标题颜色 */
        entrance_title_color: string;
        entrance_title_size: number;
        /** 入口副文案颜色 */
        entrance_desc_color: string;
        entrance_desc_size: number;
        /** 双入口卡片圆角 */
        entrance_radius: number;
        /** 入口卡片背景（支持渐变） */
        entrance_color_list: color_list[];
        entrance_direction: string;
        /** 入口分割线（竖线宽 / 横线高为粗细；用 margin 压缩可视长度） */
        entrance_divider_v_color: string;
        entrance_divider_v_width: number;
        entrance_divider_v_margin: marginStyle;
        entrance_divider_h_color: string;
        entrance_divider_h_height: number;
        entrance_divider_h_margin: marginStyle;
        /** 内容区内边距 */
        content_padding: paddingStyle;
        common_style: object;
    };
}

const defaultEntrance = (): UserInfoEntrance[] => [
    { id: '1', title: '会员中心', desc: '查看新权益', img: [], icon: 'gift', link: {} },
    { id: '2', title: '积分商城', desc: '限量兑神券', img: [], icon: 'shop', link: {} },
];

const defaultUserInfo: DefaultUserInfo = {
    content: {
        content_top: {
            ...commonTop,
        },
        theme: '0',
        config: ['order_count', 'goods_favor_count', 'goods_browse_count', 'integral_number', 'number_code'],
        icon_setting: [
            { id: '1', img: [], icon: 'setup', link: { name: '设置中心', page: '/pages/setup/setup' } },
            { id: '2', img: [], icon: 'smallbell', link: { name: '我的消息', page: '/pages/message/message' } },
        ],
        entrance_list: defaultEntrance(),
        entrance_layout: '2',
        entrance_icon_position: 'right',
        side_list: [{ id: 'side', title: '积分商城', desc: '积分可换好物', img: [], icon: 'shop', link: {} }],
    },
    style: {
        user_avatar_size: '60',
        user_name_color: 'rgba(255, 255, 255, 1)',
        user_name_weight: 'bold',
        user_name_size: 16,
        number_code_color_list: [
            { color: 'rgba(254, 184, 143, 1)', color_percentage: undefined },
            { color: 'rgba(255, 227, 220, 1)', color_percentage: undefined },
        ],
        number_code_color: 'rgba(255, 255, 255, 0.85)',
        number_code_direction: '90deg',
        number_code_weight: '400',
        number_code_size: 10,
        img_size: '23',
        img_space: '25',
        stats_name_color: 'rgba(255, 255, 255, 0.9)',
        stats_name_weight: '400',
        stats_name_size: 12,
        stats_number_color: 'rgba(255, 255, 255, 1)',
        stats_number_weight: 'bold',
        stats_number_size: 16,
        entrance_title_color: 'rgba(51, 51, 51, 1)',
        entrance_title_size: 14,
        entrance_desc_color: 'rgba(234, 126, 63, 1)',
        entrance_desc_size: 11,
        entrance_radius: 12,
        entrance_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
        entrance_direction: '180deg',
        entrance_divider_v_color: 'rgba(240, 240, 240, 1)',
        entrance_divider_v_width: 1,
        entrance_divider_v_margin: { ...old_margin, margin_top: 24, margin_bottom: 24, margin_left: 12, margin_right: 12 },
        entrance_divider_h_color: 'rgba(240, 240, 240, 1)',
        entrance_divider_h_height: 1,
        entrance_divider_h_margin: { ...old_margin, margin_top: 12, margin_bottom: 12 },
        content_padding: {
            padding: 16,
            padding_top: 16,
            padding_bottom: 16,
            padding_left: 16,
            padding_right: 16,
        },
        common_style: {
            ...defaultCommon,
            direction: '180deg',
            color_list: [
                { color: 'rgba(255, 214, 194, 1)', color_percentage: undefined },
                { color: 'rgba(255, 186, 176, 1)', color_percentage: undefined },
            ],
        },
    },
};

export default defaultUserInfo;
