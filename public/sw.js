// 푸시 알림만 처리한다. 화면을 저장(오프라인 캐시)하지 않는다
self.addEventListener("push", (event) => {
  const message = event.data.json()
  event.waitUntil(
    self.registration.showNotification(message.title, {
      body: message.body,
      icon: "/icons/icon-192.png",
      // 같은 알림이 쌓이지 않게 한다
      tag: "daily-letter"
    })
  )
})

self.addEventListener("notificationclick", (event) => {
  event.notification.close()
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((windows) => {
      const openWindow = windows[0]
      return openWindow ? openWindow.focus() : self.clients.openWindow("/")
    })
  )
})
