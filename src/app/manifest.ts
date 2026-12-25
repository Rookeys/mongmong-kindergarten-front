import type { MetadataRoute } from "next"

/** 홈 화면에 설치할 때 쓰는 정보 (PWA, 안드로이드 앱). TODO: 아이콘은 임시 그림 (docs/designer-request.md) */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "몽몽유치원",
    short_name: "몽몽유치원",
    description: "하루 한 질문에 답하며 캐릭터를 키우는 편지 일지",
    lang: "ko",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#150f62",
    theme_color: "#150f62",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  }
}
