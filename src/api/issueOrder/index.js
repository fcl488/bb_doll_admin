import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/issue/order/admin/query',
            method: 'post',
            data: dto
        })
    },
    agree(dto) {
        return request({
            url: '/issue/order/admin/agree',
            method: 'post',
            data: dto
        })
    },
    reject(dto) {
        return request({
            url: '/issue/order/admin/reject',
            method: 'post',
            data: dto
        })
    },
    info(dto) {
        return request({
            url: '/issue/order/admin/info',
            method: 'post',
            data: dto
        })
    },
}