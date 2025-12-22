import request from '@/utils/request'

export default {
  getList(obj) {
    return request({
      url: '/product/admin/query',
      method: 'post',
      data: obj,
    })
  },
  create(obj) {
    return request({
      url: '/product/admin/create',
      method: 'post',
      data: obj,
    })
  },
  update(obj) {
    return request({
      url: '/product/admin/update',
      method: 'post',
      data: obj,
    })
  },
  delete(id) {
    return request({
      url: '/product/admin/remove',
      method: 'post',
      params:{
        id: id
      }
    })
  },
  getInfo(id) {
    return request({
      url: '/product/admin/info',
      method: 'get',
      params: {
        id: id
      },
    })
  },
}
