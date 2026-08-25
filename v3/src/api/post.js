import request from '@/utils/request'

export function getPosts() {
  return request({
    url: '/posts',
    method: 'get',
    params: { _limit: 8 }
  })
}

export function getPost(id) {
  return request({
    url: `/posts/${id}`,
    method: 'get'
  })
}
