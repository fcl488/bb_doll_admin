import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/comment/admin/query',
            method: 'post',
            data: dto
        })
    },
    remove(dto) {
        return request({
            url: '/comment/admin/remove',
            method: 'post',
            data: dto
        })
    },
}