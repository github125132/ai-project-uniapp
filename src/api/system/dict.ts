import type { DictData } from '@/types/api'
import { http } from '@/utils/request'
import { getStorage, setStorage, storageKeys } from '@/utils/storage'

const CACHE_TTL = 5 * 60 * 1000

interface DictCache {
  expireAt: number
  list: DictData[]
}

export async function getDictDataApi(type: string, force = false) {
  const key = `${storageKeys.dictPrefix}${type}`
  const cached = getStorage<DictCache>(key)

  if (!force && cached && cached.expireAt > Date.now()) {
    return cached.list
  }

  const list = await http.get<DictData[]>('/system/dict-data/type', { type })
  setStorage<DictCache>(key, {
    expireAt: Date.now() + CACHE_TTL,
    list
  })
  return list
}
