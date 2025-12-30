import request from '@/utils/request'

export default {
  createMedic(dto) {
    return request({
      url: '/nursing/medic/admin/create',
      method: 'post',
      data: dto,
    })
  },
  updateMedic(dto) {
    return request({
      url: '/nursing/medic/admin/update',
      method: 'post',
      data: dto,
    })
  },
  removeMedic(dto) {
    return request({
      url: '/nursing/medic/admin/remove',
      method: 'post',
      data: dto,
    })
  },
  queryMedic(dto) {
    return request({
      url: '/nursing/medic/admin/query',
      method: 'post',
      data: dto,
    })
  },
  infoMedic(dto) {
    return request({
      url: '/nursing/medic/admin/info',
      method: 'post',
      data: dto,
    })
  },
  resetPassword(dto) {
    return request({
      url: '/nursing/medic/admin/resetPassword',
      method: 'post',
      data: dto,
    })
  },
  allqueryMedic(dto) {
    return request({
      url: '/nursing/medic/admin/all/query',
      method: 'post',
      data: dto,
    })
  },
}
