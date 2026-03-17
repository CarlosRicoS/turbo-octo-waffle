# Ionic Angular Project

This repository contains an Ionic Angular app scaffolded in the `portal_web` folder.

## Web (Browser)

```sh
cd portal_web
npm install
ionic serve
```

## Web Build

```sh
cd portal_web
npm run build
```

## Android (Emulator or Device)

Initial setup (run once):

```sh
cd portal_web
npm install
npm install @capacitor/android
npx cap add android
```

Build and sync web assets to Android:

```sh
cd portal_web
npm run build
npx cap sync android
```

Open Android Studio:

```sh
cd portal_web
npx cap open android
```

Alternatively, run directly on a connected device or running emulator:

```sh
cd portal_web
ionic cap run android
```