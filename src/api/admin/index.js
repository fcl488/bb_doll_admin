import request from '@/utils/request'

export default {
  login(username, password) {
    return request({
      url: '/admin/login',
      method: 'post',
      data: {
        account: username,
        password: password,
      },
    })
  },
  getInfo() {
    return request({
        url: '/admin/info',
        method: 'get'
    })
  }
}
