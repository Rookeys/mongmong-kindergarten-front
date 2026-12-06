/**
 * 안드로이드 앱(android/)이 주소창 없이 이 사이트를 열 수 있게 허락하는 파일.
 * ANDROID_CERT_SHA256: 서명 키 SHA-256 지문. 여러 개면 콤마로 구분 (Play Console의 앱 서명 키, 업로드 키)
 */
export function GET() {
  const fingerprints = (process.env.ANDROID_CERT_SHA256 ?? "")
    .split(",")
    .map((value) => value.trim())
    .filter(Boolean)

  return Response.json([
    {
      relation: ["delegate_permission/common.handle_all_urls"],
      target: {
        namespace: "android_app",
        package_name: "today.mongmong.app",
        sha256_cert_fingerprints: fingerprints
      }
    }
  ])
}
