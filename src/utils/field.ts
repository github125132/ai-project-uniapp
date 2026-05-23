import { uploadFileApi } from '@/api/infra/file'
import { toast } from './feedback'

export function scanCode() {
  return new Promise<string>((resolve, reject) => {
    uni.scanCode({
      success: (res) => resolve(res.result),
      fail: reject
    })
  })
}

export function chooseImage(count = 1) {
  return new Promise<string[]>((resolve, reject) => {
    uni.chooseImage({
      count,
      sizeType: ['compressed'],
      sourceType: ['camera', 'album'],
      success: (res) => resolve(Array.isArray(res.tempFilePaths) ? res.tempFilePaths : [res.tempFilePaths]),
      fail: reject
    })
  })
}

export function getLocation() {
  return new Promise<UniApp.GetLocationSuccess>((resolve, reject) => {
    uni.getLocation({
      type: 'gcj02',
      geocode: true,
      success: resolve,
      fail: reject
    })
  })
}

export function previewFile(url: string) {
  if (!url) {
    toast('文件地址为空')
    return
  }

  const imageExts = ['.jpg', '.jpeg', '.png', '.gif', '.webp']
  if (imageExts.some((ext) => url.toLowerCase().includes(ext))) {
    uni.previewImage({
      urls: [url],
      current: url
    })
    return
  }

  // #ifdef H5
  window.open(url)
  // #endif

  // #ifndef H5
  uni.downloadFile({
    url,
    success: (res) => {
      uni.openDocument({
        filePath: res.tempFilePath,
        showMenu: true
      })
    }
  })
  // #endif
}

export async function chooseAndUploadImage(directory?: string) {
  const [filePath] = await chooseImage(1)
  if (!filePath) throw new Error('未选择图片')
  return uploadFileApi({
    filePath,
    directory
  })
}
