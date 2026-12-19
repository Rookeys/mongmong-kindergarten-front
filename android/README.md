# 안드로이드 앱

배포된 웹(`https://mongmong.today`)을 앱 화면으로 띄우는 TWA(Trusted Web Activity)다. 화면과 기능은 모두 웹에서 나오므로 웹을 배포하면 앱에도 바로 반영된다. 앱을 다시 올리는 것은 아이콘·이름·주소를 바꿀 때뿐이다.

- 패키지 이름: `today.mongmong.app` (스토어에 올리면 바꿀 수 없다. AdMob 때문에 Capacitor로 바꿀 때도 같은 값과 같은 서명 키를 쓴다)
- 필요한 것: JDK 17 이상, Android SDK (`local.properties`에 `sdk.dir=...`)

## 처음 한 번: 업로드 키 만들기

키와 비밀번호를 잃어버리면 앱을 업데이트할 수 없다. 이 폴더 밖 안전한 곳에도 백업한다.

```bash
cd android
keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
```

`android/keystore.properties` (git에 올라가지 않는다):

```properties
storeFile=upload.jks
storePassword=입력한 비밀번호
keyAlias=upload
keyPassword=입력한 비밀번호
```

## 빌드

```bash
./gradlew bundleRelease   # Play Console에 올릴 파일: app/build/outputs/bundle/release/app-release.aab
./gradlew assembleDebug   # 기기에서 바로 설치해 볼 파일: app/build/outputs/apk/debug/app-debug.apk
```

올릴 때마다 `app/build.gradle.kts`의 `versionCode`를 1씩 올린다.

## 주소창 없애기 (Digital Asset Links)

사이트가 앱을 허락해야 주소창 없이 열린다. 허락하지 않으면 앱 위에 주소창이 보인다.

1. Play Console > 앱 > 테스트 및 출시 > 앱 무결성 > 앱 서명에서 **앱 서명 키**와 **업로드 키**의 SHA-256 지문을 복사한다.
2. Cloudflare Worker 실행 변수(Settings → Variables and Secrets) `ANDROID_CERT_SHA256`에 두 값을 콤마로 이어 넣는다. 다시 배포하지 않아도 바로 적용된다.
3. `https://mongmong.today/.well-known/assetlinks.json`에 두 값이 보이는지 확인한다.
