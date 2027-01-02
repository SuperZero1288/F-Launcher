<p align="center">
  <img src="docs/images/launcher.png" width="100" alt="">
</p>
<h1 align="center">F Launcher</h1>
<p align="center">ホーム画面とロック画面を一緒にカスタマイズできる、Android 向けのホームアプリです。</p>

<p align="center">
  <a href="https://github.com/SuperZero1288/F-Launcher/releases"><img alt="ベータ版を含む最新リリース" src="https://img.shields.io/github/v/release/SuperZero1288/F-Launcher?include_prereleases&amp;sort=date&amp;label=Release&amp;color=4677B5"></a>
  <img alt="Android 4.4 以降に対応" src="https://img.shields.io/badge/Android-4.4%2B-3CA797">
  <a href="https://github.com/SuperZero1288/F-Launcher/releases"><img alt="累計ダウンロード数" src="https://img.shields.io/github/downloads/SuperZero1288/F-Launcher/total?label=Downloads&amp;color=3CA797"></a>
</p>
<p align="center">
  <a href="https://github.com/SuperZero1288/F-Launcher/releases"><strong>APK を入手</strong></a>
  &nbsp; · &nbsp; <a href="https://superzero1288.github.io/F-Launcher/">公式サイト</a>
  &nbsp; · &nbsp; <a href="https://github.com/SuperZero1288/F-Launcher/issues">不具合の報告</a>
</p>

## テーマ

<p align="center">
  <img src="docs/images/material.webp" width="32%" alt="Material のホーム画面">
  <img src="docs/images/liquidglass.webp" width="32%" alt="LiquidGlass のホーム画面">
  <img src="docs/images/pebble.webp" width="32%" alt="Pebble のホーム画面">
  <br>
  <sub>左から Material、LiquidGlass、Pebble</sub>
</p>

壁紙と配置をそろえてテーマを切り替えた例です。「テーマと壁紙」で全体のテーマを選んだあと、アイコン、内蔵ウィジェット、ロック画面のテーマを個別に変更できます。LiquidGlass は設定画面では「ガラス」と表示されます。

## ホーム画面とロック画面

<p align="center">
  <img src="docs/images/editor.webp" width="32%" alt="セカンドスペースとホームを分けて編集">
  <img src="docs/images/lock.webp" width="32%" alt="ロック画面のプレビューと時計のスタイル選択">
  <img src="docs/images/settings.webp" width="32%" alt="ホームのプレビューと設定項目">
  <br>
  <sub>左からホーム編集、ロック画面の時計、設定</sub>
</p>

- **セカンドスペース**　上部に置いた時計やアプリは、下のページを左右に切り替えても同じ位置に残ります。上下それぞれの行数と列数を調整できます。
- **ウィジェットスタック**　複数のウィジェットを同じ場所に重ね、スワイプして切り替えられます。
- **ホーム編集**　空いている場所を長押しすると、アイテムの大きさや配置を変更できます。ホームに戻ったときに開くページも選べます。
- **アプリドロワー**　ホームを上にスワイプしてアプリを探せます。ドックにアプリ一覧を開くボタンを置くこともできます。
- **ロック画面**　時計の書体や大きさを変えたり、通知を確認したり、音楽を操作したりできます。ロック画面とホームの両方に「可変時計」を置いて同期すると、解除に合わせて時計がホームの位置へ移動します。

## インストール

1. [GitHub Releases](https://github.com/SuperZero1288/F-Launcher/releases) で使いたいバージョンを開き、**Assets** から名前が `FLauncher-FORM-` で始まる `.apk` ファイルをダウンロードします。
2. ダウンロードした APK を開きます。Android から確認が表示されたら、ダウンロードに使ったアプリからのインストールを許可します。
3. F Launcher を起動し、初期設定でデフォルトのホームアプリに選びます。

> [!NOTE]
> **Pre-release** は正式公開前のテスト版です。対応は Android 4.4 以降で、端末や Android のバージョンによって使える機能が異なります。

### 更新方法

F Launcher の設定で「F Launcherについて」を開き、「バージョン」カードの「更新を確認」をタップします。同じ画面の「更新チャンネル」で、通常（正式版）とベータを切り替えられます。新しい APK を開いて上書きインストールすると、設定と配置を引き継げます。

**FORM 00.01.000-beta.1 / beta.2 をお使いの方**は、`FORM 00.beta.3` 以降の新しい FORM 形式への移行時に一度だけ [Releases](https://github.com/SuperZero1288/F-Launcher/releases) から手動で更新してください。

<details>
<summary>公開前の開発版を使っていた場合</summary>

デバッグ署名の開発版には配布用 APK を上書きできません。開発版をアンインストールすると設定やホームの配置が消えます。移行前にスクリーンショットなどで控えてください。

</details>

## 権限と通信

| 機能 | 使用する権限や情報 |
| --- | --- |
| 通知と音楽操作 | 通知ドットやロック画面での通知表示、音楽操作に「通知へのアクセス」を使います。ロック画面での通知表示は Android 8 以降に対応しています。 |
| 壁紙のプレビューとぼかし | 端末の壁紙を読み取るため、Android 11 以降では「すべてのファイルへのアクセス」、Android 8.1〜10 ではストレージの読み取り許可が必要になる場合があります。 |
| 天気 | 都市の検索時に入力した地名を、予報の取得時に選んだ場所の緯度と経度を [Open-Meteo](https://open-meteo.com/) に送信します。 |
| 更新確認 | GitHub に接続して公開中のリリース情報を取得します。 |

カスタムロック画面を使っていても、PIN や指紋などの本人認証は Android が行います。

## 不具合の報告・ご要望

[GitHub Issues](https://github.com/SuperZero1288/F-Launcher/issues) で受け付けています。不具合の報告には、端末名、Android と F Launcher のバージョン、使用テーマ、再現手順、期待した動作と実際の動作を添えてください。画像や動画を添付する際は、通知や個人情報を隠してください。

## クレジット

F Launcher は [Android Open Source Project の Launcher3](https://android.googlesource.com/platform/packages/apps/Launcher3/)（Apache 2.0）をベースにしています。

- デザインと描画　[Material Design](https://m3.material.io/) ・ Vibeloom Liquid Glass（MIT）
- 書体　[Google Sans Flex](https://fonts.google.com/specimen/Google+Sans+Flex) ・ [Roboto Flex](https://fonts.google.com/specimen/Roboto+Flex)（SIL Open Font License 1.1）
- 気象データ　[Open-Meteo](https://open-meteo.com/)

開発　[SuperZero1288](https://github.com/SuperZero1288) ・ [作者のウェブサイト](https://zerrrrro.vercel.app/g/)
