const SERVICE_WORKER_PATH = "/sw.js"

/** 이 브라우저가 푸시를 받을 수 있는지. iPhone은 홈 화면에 추가해서 열었을 때만 된다. */
export function isPushSupported() {
  return "serviceWorker" in navigator && "PushManager" in window && "Notification" in window
}

/** 이 기기의 구독. 켜지 않았으면 null */
export async function getPushSubscription() {
  if (!isPushSupported()) return null
  const registration = await navigator.serviceWorker.getRegistration(SERVICE_WORKER_PATH)
  return (await registration?.pushManager.getSubscription()) ?? null
}

/** 이 기기를 구독한다. 알림 권한을 받은 다음 부른다. */
export async function subscribePush(publicKey: string) {
  await navigator.serviceWorker.register(SERVICE_WORKER_PATH)
  const registration = await navigator.serviceWorker.ready
  // 서버 키가 바뀌었으면 예전 구독으로는 다시 구독할 수 없다
  await (await registration.pushManager.getSubscription())?.unsubscribe()
  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: publicKey
  })
  const { endpoint, keys } = subscription.toJSON()
  return { endpoint: endpoint!, p256dh: keys!.p256dh, auth: keys!.auth }
}

/** 이 기기의 구독을 끊는다. 실패해도 다음 동작(로그아웃 등)은 진행한다. */
export async function unsubscribePush() {
  try {
    const subscription = await getPushSubscription()
    await subscription?.unsubscribe()
  } catch {}
}
