---
title: Android Package Names Explained – How to Identify an App
description: Every Android app has a unique package name (application ID). Learn what it is, where to find it, and why it is the best way to tell look-alike apps apart.
answer: An Android package name, also called the application ID, is a unique identifier such as com.example.game. Google uses it to identify the app on your device and on Google Play, so two apps with the same display name but different package names are different apps.
published: 2026-11-29
modified: 2026-11-29
reviewedBy: YonoCompany Editorial Team
status: published
relatedPosts: [lookalike-app-names, apk-files-explained, android-app-permissions]
sources:
  - id: android-appid
    url: https://developer.android.com/build/configure-app-module
    title: Configure the app module
    publisher: Android Developers (Google)
    sourceType: official
    accessed: 2026-11-29
    supports: The application ID uniquely identifies the app on the device and in the Google Play Store; changing it makes Google Play treat the upload as a completely different app.
faq:
  - question: Can two apps on Google Play have the same package name?
    answer: No. The application ID uniquely identifies an app in the Google Play Store.
  - question: Can two apps have the same display name?
    answer: Yes. Display names and icons are not unique, which is why the package name is the better identifier.
---

## What a package name is

When developers build an Android app, they give it an **application ID** — commonly called its package name. It looks like a reversed web address: `com.example.cardgame`.

Android’s developer documentation states that this ID uniquely identifies the app on the device and in the Google Play Store. It also notes that if a developer changes the application ID, Google Play treats the upload as a completely different app.

## Why it matters for look-alike apps

The name you see under an icon is just a label. Several apps can use the same or very similar labels and icons. The package name cannot be shared on Google Play, so:

| If two apps have… | Then… |
|---|---|
| The same name, different package names | They are different apps |
| The same package name (on Google Play) | It is the same app listing |
| A new package name after an “update” from a link | You may be installing a different app |

## How to find an app’s package name

1. **On Google Play in a browser:** open the app’s page. The address contains `id=` followed by the package name.
2. **On your phone:** open *Settings → Apps*, choose the app, and look at the app details (the exact location varies by phone maker).

## How YonoCompany uses package names

Where a reliable source shows it, each [application profile](/yono-games/) lists the Android package name in its key facts. That is how we keep apps with near-identical names apart — and why we do not merge two listings simply because their names or icons match. See also [look-alike app names and clones](/blogs/lookalike-app-names/).
