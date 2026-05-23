import { appConfig } from '@/config/app'
import { getStorage, storageKeys } from '@/utils/storage'

export interface UploadOptions {
  filePath: string
  name?: string
  directory?: string
}

export function uploadFileApi(options: UploadOptions) {
  const accessToken = getStorage<string>(storageKeys.accessToken, '')
  const header: Record<string, string> = {}

  if (accessToken) {
    header.Authorization = `Bearer ${accessToken}`
  }
  if (appConfig.tenantEnable && appConfig.tenantId) {
    header['tenant-id'] = appConfig.tenantId
  }

  return new Promise<string>((resolve, reject) => {
    uni.uploadFile({
      url: `${appConfig.apiBaseUrl}/infra/file/upload`,
      filePath: options.filePath,
      name: options.name || 'file',
      header,
      formData: {
        directory: options.directory || appConfig.uploadDirectory
      },
      success: (res) => {
        try {
          const result = JSON.parse(res.data)
          if (result.code === 0) {
            resolve(result.data)
            return
          }
          reject(new Error(result.msg || '上传失败'))
        } catch {
          reject(new Error('上传结果解析失败'))
        }
      },
      fail: reject
    })
  })
}
