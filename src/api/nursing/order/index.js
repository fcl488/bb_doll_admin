import request from '@/utils/request'

export default {
  query(dto) {
    return request({
      url: '/nursing/order/admin/query',
      method: 'post',
      data: dto,
    })
  },
  info(dto) {
    return request({
      url: '/nursing/order/admin/info',
      method: 'post',
      data: dto,
    })
  },
  cancel(dto) {
    return request({
      url: '/nursing/order/admin/cancel',
      method: 'post',
      data: dto,
    })
  },
  alltoMedic(dto) {
    return request({
      url: '/nursing/order/admin/allto/medic',
      method: 'post',
      data: dto,
    })
  },
  departMedic(dto) {
    return request({
      url: '/nursing/order/admin/depart/medic',
      method: 'post',
      data: dto,
    })
  },
  finish(dto) {
    return request({
      url: '/nursing/order/admin/finish',
      method: 'post',
      data: dto,
    })
  },
  startService(dto) {
    return request({
      url: '/nursing/order/admin/start/service',
      method: 'post',
      data: dto,
    })
  },
  setServiceTime(dto) {
    return request({
      url: '/nursing/order/admin/set/service/time',
      method: 'post',
      data: dto,
    })
  },
  baseStatistics() {
    return request({
      url: '/nursing/order/admin/baseStatistics',
      method: 'post',
    })
  },
  monthStatistics(dto) {
    return request({
      url: '/nursing/order/admin/month/statistics',
      method: 'post',
      data: dto,
    })
  },
}
