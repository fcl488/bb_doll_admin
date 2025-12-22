import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/order/admin/query',
            method: 'post',
            data: dto
        })
    },
    delivery(dto) {
        return request({
            url: '/order/admin/delivery',
            method: 'post',
            data: dto
        })
    },
    cancel(dto) {
        return request({
            url: '/order/admin/cancel',
            method: 'post',
            data: dto
        })
    },
    remove(dto) {
        return request({
            url: '/order/remove',
            method: 'post',
            data: dto
        })
    },
    info(dto) {
        return request({
            url: '/order/admin/info',
            method: 'post',
            data: dto
        })
    },
    export() {
        return request({
            url:'/order/admin/export',
            method: 'get',
            responseType: 'blob'
        })
    },
    baseStatistics() {
        return request({
            url: '/order/admin/baseStatistics',
            method: 'post'
        })
    },
    monthStatistics(dto) {
        return request({
            url: '/order/admin/month/statistics',
            method: 'post',
            data: dto
        })
    },
    topProduct() {
        return request({
            url: '/order/admin/top/product',
            method: 'post'
        })
    },
    topBrand() {
        return request({
            url: '/order/admin/top/brand',
            method: 'post'
        })
    }
}