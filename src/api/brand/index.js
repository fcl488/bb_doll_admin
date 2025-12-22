import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/brand/admin/query',
            method: 'post',
            data: dto
        })
    },
    create(dto) {
        return request({
            url: '/brand/admin/create',
            method: 'post',
            data: dto
        })
    },
    info(id) {
        return request({
            url: '/brand/admin/info',
            method: 'get',
            params: {
                id: id
            }
        })
    },
    update(dto) {
        return request({
            url: '/brand/admin/update',
            method: 'post',
            data: dto
        })
    },
    remove(dto) {
        return request({
            url: '/brand/admin/remove',
            method: 'post',
            data: dto
        })
    },
    queryAllForProduct() {
        return request({
            url: '/brand/admin/all/for/product',
            method: 'get'
        })
    }
}