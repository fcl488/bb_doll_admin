import request from '@/utils/request'

export default {
  queryProject(dto) {
    return request({
      url: '/nursing/project/admin/query',
      method: 'post',
      data: dto,
    })
  },
  createProject(dto) {
    return request({
      url: '/nursing/project/admin/create',
      method: 'post',
      data: dto,
    })
  },
  infoProject(dto) {
    return request({
      url: '/nursing/project/admin/info',
      method: 'post',
      data: dto,
    })
  },
  updateProject(dto) {
    return request({
      url: '/nursing/project/admin/update',
      method: 'post',
      data: dto,
    })
  },
  removeProject(dto) {
    return request({
      url: '/nursing/project/admin/remove',
      method: 'post',
      data: dto,
    })
  },
}
