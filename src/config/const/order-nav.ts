import { get_math } from '@/utils';
import defaultCommon from './index';
import commonTop from './common-top';

export type OrderNavItem = {
    id: string;
    title: string;
    /** 业务状态码，供端上取角标数量，面板不展示 */
    status: string | number;
    img: uploadList[];
    icon: string;
    link: object;
};

export type OrderNavComData = {
    content: {
        content_top: object;
        /** mall | realstore，按组件 key 固定写入，不可在面板切换 */
        order_type: string;
        view_all_show: string;
        view_all: {
            title: string;
            img: uploadList[];
            icon: string;
            link: object;
        };
        status_list: OrderNavItem[];
    };
    style: {
        item_color: string;
        item_size: number;
        icon_size: number;
        icon_color: string;
        /** 角标文字颜色（内容由端上固定，不可配） */
        badge_color: string;
        /** 角标字号 */
        badge_size: number;
        /** 角标区域背景色 */
        badge_bg_color: string;
        /** 全部入口左侧竖线（对齐用户信息入口竖线配置） */
        divider_color: string;
        divider_width: number;
        divider_margin: marginStyle;
        content_color_list: color_list[];
        content_direction: string;
        content_radius: number;
        content_padding: paddingStyle;
        common_style: object;
    };
};

export const mallStatusDefaults = (): OrderNavItem[] => [
    { id: get_math(), title: '待付款', status: 1, img: [], icon: 'wait-payment', link: { name: '待付款', page: '/pages/user-order/user-order?status=1' } },
    { id: get_math(), title: '待发货', status: 2, img: [], icon: 'wait-delivery', link: { name: '待发货', page: '/pages/user-order/user-order?status=2' } },
    { id: get_math(), title: '待收货', status: 3, img: [], icon: 'wait-receive-delivery', link: { name: '待收货', page: '/pages/user-order/user-order?status=3' } },
    { id: get_math(), title: '退款/售后', status: 101, img: [], icon: 'refund-aftersales', link: { name: '退款售后', page: '/pages/user-orderaftersale/user-orderaftersale' } },
];

export const realstoreStatusDefaults = (): OrderNavItem[] => [
    { id: get_math(), title: '待处理', status: '0,1', img: [], icon: 'wait-payment', link: { name: '待处理', page: '/pages/plugins/realstore/orderallot-list/orderallot-list?status=0,1' } },
    { id: get_math(), title: '服务中', status: '2,5', img: [], icon: 'service-star', link: { name: '服务中', page: '/pages/plugins/realstore/orderallot-list/orderallot-list?status=2,5' } },
    { id: get_math(), title: '待收货', status: '3', img: [], icon: 'wait-receive-delivery', link: { name: '待收货', page: '/pages/plugins/realstore/orderallot-list/orderallot-list?status=3' } },
    { id: get_math(), title: '退款/售后', status: '101', img: [], icon: 'refund-aftersales', link: { name: '退款售后', page: '/pages/user-orderaftersale/user-orderaftersale' } },
];

const shared_style = () => ({
    item_color: 'rgba(51, 51, 51, 1)',
    item_size: 12,
    icon_size: 28,
    icon_color: 'rgba(51, 51, 51, 1)',
    badge_color: '#fff',
    badge_size: 10,
    badge_bg_color: '#ff3f3f',
    divider_color: 'rgba(238, 238, 238, 1)',
    divider_width: 1,
    divider_margin: {
        margin: 0,
        margin_top: 12,
        margin_bottom: 12,
        margin_left: 0,
        margin_right: 0,
    },
    content_color_list: [{ color: 'rgba(255, 255, 255, 1)', color_percentage: undefined }],
    content_direction: '90deg',
    content_radius: 8,
    content_padding: {
        padding: 0,
        padding_top: 0,
        padding_bottom: 0,
        padding_left: 0,
        padding_right: 0,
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
});

export const createOrderNavDefault = (order_type: 'mall' | 'realstore'): OrderNavComData => {
    if (order_type === 'realstore') {
        return {
            content: {
                content_top: { ...commonTop },
                order_type: 'realstore',
                view_all_show: '1',
                view_all: {
                    title: '门店订单',
                    img: [],
                    icon: 'shop-order',
                    link: { name: '门店订单', page: '/pages/plugins/realstore/orderallot-list/orderallot-list' },
                },
                status_list: realstoreStatusDefaults(),
            },
            style: shared_style(),
        };
    }
    return {
        content: {
            content_top: { ...commonTop },
            order_type: 'mall',
            view_all_show: '1',
            view_all: {
                title: '我的订单',
                img: [],
                icon: 'order-list',
                link: { name: '我的订单', page: '/pages/user-order/user-order' },
            },
            status_list: mallStatusDefaults(),
        },
        style: shared_style(),
    };
};
