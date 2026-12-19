import java.util.Properties

plugins {
    id("com.android.application")
}

// 출시 서명: android/keystore.properties (git에 올리지 않는다). 없으면 release 빌드는 서명되지 않는다
val keystoreProperties = Properties().apply {
    val file = rootProject.file("keystore.properties")
    if (file.exists()) file.inputStream().use { load(it) }
}

android {
    namespace = "today.mongmong.app"
    compileSdk = 36

    defaultConfig {
        // 스토어에 한 번 올리면 바꿀 수 없다. 나중에 Capacitor로 바꿀 때도 같은 값을 쓴다
        applicationId = "today.mongmong.app"
        minSdk = 24
        targetSdk = 36
        versionCode = 1
        versionName = "1.0.0"
    }

    signingConfigs {
        if (keystoreProperties.isNotEmpty()) {
            create("release") {
                storeFile = rootProject.file(keystoreProperties.getProperty("storeFile"))
                storePassword = keystoreProperties.getProperty("storePassword")
                keyAlias = keystoreProperties.getProperty("keyAlias")
                keyPassword = keystoreProperties.getProperty("keyPassword")
            }
        }
    }

    buildTypes {
        release {
            signingConfig = signingConfigs.findByName("release")
        }
    }
}

dependencies {
    implementation("com.google.androidbrowserhelper:androidbrowserhelper:2.8.0")
}
