import request from '@/utils/request'

export default {
  query(dto) {
    return request({
      url: '/carousel/admin/query',
      method: 'post',
      data: dto,
    })
  },
  create(dto) {
    return request({
      url: '/carousel/admin/create',
      method: 'post',
      data: dto,
    })
  },
  info(id) {
    return request({
      url: '/carousel/admin/info',
      method: 'get',
      params: {
        id: id
      },
    })
  },
  update(dto) {
    return request({
      url: '/carousel/admin/update',
      method: 'post',
      data: dto,
    })
  },
  remove(dto) {
    return request({
      url: '/carousel/admin/remove',
      method: 'post',
      data: dto,
    })
  },
  changeStatus(dto) {
    return request({
      url: '/carousel/admin/changeStatus',
      method: 'post',
      data: dto,
    })
  },
}
