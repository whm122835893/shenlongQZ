import { mockRoutes, fail } from '@/mock'

/**
 * 请求层：本地直接分发到 Mock 路由表（不发真实 HTTP 请求，本项目无后端依赖）。
 * 保留与 axios 一致的调用方式，未来接入真实后端时只需替换本文件实现。
 * 响应结构与原站一致：{code, msg, time, data}，code !== 1 视为业务失败。
 */

/**
 * 原站实测：未登录访问下列接口时后端返回 HTTP 401 {code:401, msg:"请登录后操作", data:null}，
 * 前端全局拦截器静默处理（不弹 toast、不跳登录），页面停留在空态或"加载中"。
 * 其余接口（getConfig/getSeries/getMarketList/afficheList 等）未登录仍返回 200。
 */
const NEED_LOGIN_APIS = [
  '/api/synthesis/themeinfo',
  '/api/order/order/orderList',
  '/api/user_collection/user_collection/antMycollection',
  '/api/user_collection/user_collection/detail/ids',
  '/api/crystal_goods/list',
  '/api/user/commision_info',
  '/api/user/ranking',
]

function isNeedLogin(url) {
  return NEED_LOGIN_APIS.some((p) => url === p || url.startsWith(p + '/') || (p.endsWith('/ids') && url.startsWith(p)))
}

function unauth() {
  return { code: 401, msg: '请登录后操作', time: String(Math.floor(Date.now() / 1000)), data: null }
}

async function request({ url, method = 'POST', data = {}, headers = {} }) {
  const key = `${String(method).toUpperCase()} ${url}`
  const token = localStorage.getItem('token') || ''

  // 未登录且命中需登录接口 → 原站行为：静默 401（不弹提示、不跳转）
  if (!token && isNeedLogin(url)) {
    console.debug('[mock 401]', key, '请登录后操作')
    return unauth()
  }

  let handler = mockRoutes[key]
  let prefixKey = ''
  if (!handler) {
    // 路径参数接口回退匹配（原站存在 RESTful 路径，如 /api/market/market/MarketDetail/ids/68761）
    prefixKey = Object.keys(mockRoutes).find(
      (k) =>
        k.startsWith(`${String(method).toUpperCase()} `) &&
        k.endsWith('/') &&
        key.startsWith(k),
    )
    if (prefixKey) handler = mockRoutes[prefixKey]
  }
  if (!handler) {
    console.warn('[mock] 未注册的接口:', key)
    return fail('接口未实现')
  }
  const finalHeaders = { ...headers }
  if (token) finalHeaders.token = token
  const result = await handler(data, finalHeaders, prefixKey ? key.slice(prefixKey.length) : undefined)
  // 模拟真实网络延迟：让骨架屏/加载态真实呈现（接真实后端后此行可删除）
  await new Promise((r) => setTimeout(r, 250))
  console.debug('[mock api]', key, data, '->', result)
  return result
}

export default request
