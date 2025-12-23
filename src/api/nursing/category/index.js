import request from '@/utils/request'

export default {
    queryCategory(dto){
        return request({
            url: '/nursing/category/admin/query',
            method: 'post',
            data: dto
        })
    },
    createCategory(dto){
        return request({
            url: '/nursing/category/admin/create',
            method: 'post',
            data: dto
        })
    },
    updateCategory(dto){
        return request({
            url: '/nursing/category/admin/update',
            method: 'post',
            data: dto
        })
    },
    removeCategory(dto){
        return request({
            url: '/nursing/category/admin/remove',
            method: 'post',
            data: dto
        })
    },
    allCategory(){
        return request({
            url: '/nursing/category/admin/all',
            method: 'get',
        })
    }
}