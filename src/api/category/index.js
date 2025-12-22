import request from '@/utils/request'

export default {
    getList(obj) {
        return request({
            url: '/category/admin/query',
            method: 'post',
            data: obj
        })
    },
    create(obj) {
        return request({
            url: '/category/admin/create',
            method: 'post',
            data: obj
        })
    },
    update(obj) {
        return request({
            url: '/category/admin/update',
            method: 'post',
            data: obj
        })
    },
    delete(obj) {
        return request({
            url: '/category/admin/remove',
            method: 'post',
            data: obj
        })
    },
    getInfo(id) {
        return request({
            url: '/category/admin/info',
            method: 'get',
            params: {
                id: id
            }
        })
    },
    queryAllForProduct() {
        return request({
            url: '/category/admin/all/for/product',
            method: 'get'
        })
    }
}