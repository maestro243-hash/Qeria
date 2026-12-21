# Qeria — projet Android hybride

Package : `com.afrixdev.qeria`

## Configuration alignée sur l'environnement vérifié
- Termux : OpenJDK 17.0.21.1
- Gradle installé dans Termux : 9.9.4
- Gradle Wrapper : 9.9.4
- Android Gradle Plugin : 9.5.3
- Kotlin : support intégré fourni par AGP 9.5.x (Kotlin Gradle Plugin 2.2.10)
- compileSdk : 36
- Build Tools : 36.0.0
- GitHub Actions : Temurin 17 + Android SDK 36

AGP 9.x possède le support Kotlin intégré. Il ne faut donc PAS ajouter `org.jetbrains.kotlin.android` dans les plugins de ce projet. Cela évite le double-enregistrement du plugin Kotlin.

## Générer les scripts et le JAR du Wrapper une seule fois
Le ZIP contient déjà `gradle/wrapper/gradle-wrapper.properties` pointant vers Gradle 9.9.4. Dans Termux, à la racine du projet :

```bash
gradle wrapper --gradle-version 9.9.4
chmod +x gradlew
./gradlew --version
```

Le résultat attendu est Gradle 9.9.4 et JVM 17.0.21.1. Après génération, committer aussi `gradlew`, `gradlew.bat` et `gradle/wrapper/gradle-wrapper.jar` dans GitHub.

## Vérifications
```bash
java -version
gradle --version
./gradlew --version
```

## Compilation
```bash
./gradlew assembleDebug --no-daemon --stacktrace
```

## Assets web
- `app/src/main/assets/index.html`
- `app/src/main/assets/style.css`
- `app/src/main/assets/script.js`
- `app/src/main/assets/playlists/playlist.m3u`
- `app/src/main/assets/epg/guide.xml`
- `images/`, `icons/`, `fonts/`, `libraries/`, `data/`

## Permissions et sécurité
Internet, caméra et microphone sont déclarés. Caméra et microphone sont demandés au moment où une page web les utilise. Le sélecteur de fichiers HTML est pris en charge. Les permissions de lecture globale des médias ne sont pas ajoutées à ce stade : le sélecteur Android permet à l'utilisateur de choisir les fichiers sans demander un accès général au stockage.

CORS n'est pas une permission Android. Les assets locaux sont servis par WebViewAssetLoader sur une origine HTTPS locale. Les accès file:// et le contenu mixte ne sont pas activés.
