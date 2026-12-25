"use client"

import { useTranslations } from "next-intl"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { authUpdateMySetting, getAuthGetMySettingQueryKey } from "@/apis/generated/auth/auth"
import type { GetUserSettingResponseDto } from "@/apis/generated/model"
import { pushSubscribe, usePushGetConfig } from "@/apis/generated/push/push"
import { useErrorMessage } from "@/hooks/useErrorMessage"
import { getPushSubscription, isPushSupported, subscribePush, unsubscribePush } from "@/utils/push"
import SettingToggleRow from "./SettingToggleRow"

const DEVICE_PUSH_QUERY_KEY = ["devicePush"]

interface Props {
  setting: GetUserSettingResponseDto
}

/** 푸시 알림 켜기/끄기. 알림은 기기마다 켜야 해서, 계정 설정과 이 기기의 구독이 모두 있을 때 켜진 것으로 보인다. */
export default function PushToggleRow({ setting }: Props) {
  const t = useTranslations("settings")
  const getErrorMessage = useErrorMessage()
  const queryClient = useQueryClient()
  const { data: config } = usePushGetConfig()
  const { data: device } = useQuery({
    queryKey: DEVICE_PUSH_QUERY_KEY,
    queryFn: async () => ({
      isSupported: isPushSupported(),
      isDenied: isPushSupported() && Notification.permission === "denied",
      isSubscribed: (await getPushSubscription()) !== null
    })
  })

  const changePush = useMutation({
    mutationFn: async (pushEnabled: boolean) => {
      if (pushEnabled) {
        // 누른 직후에 물어야 iPhone에서 권한 창이 뜬다
        const permission = await Notification.requestPermission()
        if (permission !== "granted" || !config?.publicKey) return setting
        await pushSubscribe(await subscribePush(config.publicKey))
      } else {
        await unsubscribePush()
      }
      return authUpdateMySetting({ pushEnabled })
    },
    onSuccess: (savedSetting) => queryClient.setQueryData(getAuthGetMySettingQueryKey(), savedSetting),
    onSettled: () => queryClient.invalidateQueries({ queryKey: DEVICE_PUSH_QUERY_KEY })
  })

  const isReady = Boolean(config?.publicKey)
  const canChange = isReady && Boolean(device?.isSupported) && !device?.isDenied

  const getDescription = () => {
    if (!config || !device) return t("pushEnabledDescription")
    if (!isReady) return t("pushNotReady")
    if (!device.isSupported) return t("pushNotSupported")
    if (device.isDenied) return t("pushDenied")
    return t("pushEnabledDescription")
  }

  return (
    <>
      <SettingToggleRow
        title={t("pushEnabled")}
        description={getDescription()}
        checked={canChange && setting.pushEnabled && Boolean(device?.isSubscribed)}
        disabled={!canChange || changePush.isPending}
        onChange={(pushEnabled) => changePush.mutate(pushEnabled)}
      />
      {changePush.error && (
        <p className="text-caption-lg text-text-danger px-[20px]">{getErrorMessage(changePush.error)}</p>
      )}
    </>
  )
}
