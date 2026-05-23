export const appConfig = {
  env: import.meta.env.VITE_APP_ENV || __APP_ENV__,
  name: import.meta.env.VITE_APP_NAME || '中药材GAP基地全流程服务平台',
  shortName: import.meta.env.VITE_APP_SHORT_NAME || 'GAP基地',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:48080/app-api',
  wsBaseUrl: import.meta.env.VITE_WS_BASE_URL || 'ws://localhost:48080/ws',
  uploadDirectory: import.meta.env.VITE_UPLOAD_DIRECTORY || 'gap/mobile',
  tenantEnable: import.meta.env.VITE_TENANT_ENABLE === 'true',
  tenantId: import.meta.env.VITE_TENANT_ID || '',
  theme: {
    primary: '#178a55',
    success: '#16a34a',
    warning: '#d97706',
    danger: '#dc2626',
    info: '#2563eb'
  }
} as const

export const SMS_LOGIN_SCENE = 1
