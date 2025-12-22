import request from '@/utils/request'

export default {
    query(dto) {
        return request({
            url: '/user/admin/query',
            method: 'post',
            data: dto
        })
    },
    info(dto) {
        return request({
            url: '/user/admin/info',
            method: 'post',
            data: dto
        })
    },
    unlock(dto) {
        return request({
            url: '/user/admin/unLock',
            method: 'post',
            data: dto
        })
    },
    resetPassword(dto) {
        return request({
            url: '/user/admin/resetPassword',
            method: 'post',
            data: dto
        })
    },
}