---
title: Android App Permissions – What a Game Should and Shouldn’t Ask For
description: How Android permissions work, the difference between install-time and runtime permissions, and which requests from a game deserve a second look.
answer: Android apps must declare the permissions they use. Some are granted automatically at install; sensitive “runtime” permissions — such as contacts, location, camera or SMS — must be approved by you while the app is running. A card or slot game rarely needs sensitive permissions, so treat such requests with caution.
published: 2026-11-29
modified: 2026-11-29
reviewedBy: YonoCompany Editorial Team
status: published
relatedPosts: [apk-files-explained, android-package-names]
sources:
  - id: android-permissions
    url: https://developer.android.com/guide/topics/permissions/overview
    title: Permissions on Android
    publisher: Android Developers (Google)
    sourceType: official
    accessed: 2026-11-29
    supports: Install-time permissions are granted automatically at install; runtime (dangerous) permissions must be requested by the app before it can access restricted data.
  - id: play-protect
    url: https://support.google.com/googleplay/answer/2812853
    title: Use Google Play Protect to help keep your apps safe & your data private
    publisher: Google Play Help
    sourceType: official
    accessed: 2026-11-29
    supports: Google Play Protect checks apps and devices for harmful behaviour, including apps from other sources.
faq:
  - question: Can I take back a permission after granting it?
    answer: Yes. Runtime permissions can be turned off in your phone’s app settings; the app may then ask again or lose that feature.
---

## Two kinds of permission

Android’s documentation describes two main types:

- **Install-time permissions** are granted automatically when you install the app. They cover lower-risk access, such as using the internet.
- **Runtime permissions** — Android also calls them *dangerous* permissions — protect sensitive data. The app has to ask for them while it is running, and you choose whether to allow them.

## What a typical game needs

Most card, slot and arcade games need very little: an internet connection if they are online, and perhaps notifications. Sensitive requests deserve a reason.

| Permission request | Questions to ask |
|---|---|
| Contacts | Why does a game need my address book? |
| SMS or call logs | Could this be used to read one-time passwords? |
| Location | Is there a legal or regional reason the app explains? |
| Camera or microphone | Is there a feature that clearly uses it? |
| Install unknown apps | Why would a game install other apps? |

If the app cannot explain a request and the feature does not obviously need it, you can deny it — and if the app refuses to work without it, that is useful information too.

## Extra protection

Google Play Protect checks apps and devices for harmful behaviour, including apps from sources other than Google Play. Keeping it switched on adds a layer of protection, though it is not a guarantee.

## On YonoCompany profiles

When a source documents an app’s permissions, the profile lists them under “Permissions and privacy”. If they are not yet documented, the profile says so rather than guessing. See also [APK files explained](/blogs/apk-files-explained/).
