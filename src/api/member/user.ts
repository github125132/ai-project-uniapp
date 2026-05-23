import type { MemberUserInfo } from '@/types/api'
import { http } from '@/utils/request'

export function getUserInfoApi() {
  return http.get<MemberUserInfo>('/member/user/get')
}
