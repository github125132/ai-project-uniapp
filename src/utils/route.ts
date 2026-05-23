import { getStorage, storageKeys } from './storage'

const LOGIN_PAGE = '/pages/login/index'
const HOME_PAGE = '/pages/workbench/index'
const WHITE_LIST = [LOGIN_PAGE]

function normalizeUrl(url: string) {
  const path = url.split('?')[0] || ''
  return path.startsWith('/') ? path : `/${path}`
}

function hasToken() {
  return Boolean(getStorage<string>(storageKeys.accessToken, ''))
}

function guard(url: string) {
  const path = normalizeUrl(url)
  const loggedIn = hasToken()

  if (!loggedIn && !WHITE_LIST.includes(path)) {
    uni.reLaunch({ url: LOGIN_PAGE })
    return false
  }
  if (loggedIn && path === LOGIN_PAGE) {
    uni.switchTab({ url: HOME_PAGE })
    return false
  }
  return true
}

export function setupRouteGuard() {
  const methods: Array<'navigateTo' | 'redirectTo' | 'reLaunch' | 'switchTab'> = [
    'navigateTo',
    'redirectTo',
    'reLaunch',
    'switchTab'
  ]

  methods.forEach((method) => {
    uni.addInterceptor(method, {
      invoke(args) {
        if (!args.url) return true
        return guard(args.url)
      }
    })
  })
}
