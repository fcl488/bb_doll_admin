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
}
