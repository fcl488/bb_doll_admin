import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/nursing/comment/admin/query',
            method: 'post',
            data: dto
        })
    },
    remove(dto) {
        return request({
            url: '/nursing/comment/admin/remove',
            method: 'post',
            data: dto
        })
    },
}