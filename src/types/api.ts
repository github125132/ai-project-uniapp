export interface CommonResult<T = unknown> {
  code: number
  msg: string
  data: T
}

export interface LoginToken {
  userId: number
  accessToken: string
  refreshToken: string
  expiresTime: string
  openid?: string
}

export interface MemberUserInfo {
  id: number
  mobile?: string
  nickname?: string
  avatar?: string
  sex?: number
  levelId?: number
  levelName?: string
  point?: number
  experience?: number
}

export interface DictData {
  label: string
  value: string | number | boolean
  colorType?: string
  cssClass?: string
}

export interface UploadFileResult {
  url: string
  name?: string
}

export interface RequestOptions<T = unknown> {
  url: string
  method?: UniApp.RequestOptions['method']
  data?: T
  header?: Record<string, string>
  params?: Record<string, string | number | boolean | undefined | null>
  timeout?: number
  showError?: boolean
  retryOnUnauthorized?: boolean
}
