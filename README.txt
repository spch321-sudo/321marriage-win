========================================
321 婚姻得勝者 · GitHub Pages 發佈說明
========================================

【本資料夾檔案】
  index.html                （App 本體，單一檔案，已內嵌所有程式）
  manifest.webmanifest      （PWA 設定：名稱、圖示、顏色）
  sw.js                     （Service Worker：離線快取，版本 v33（cw321-v33））
  icon-512-v3.png              （App 圖示 512）
  icon-192-v3.png             （App 圖示 192，也是品牌列小圖）
  icon-180-v3.png             （iOS 主畫面圖示 apple-touch-icon）
  icon-512-maskable-v3.png     （Android 自適應遮罩圖示）
  favicon-32-v3.png            （瀏覽器分頁小圖）

  ※ 這 8 個檔案要一起上傳，且全部放在同一層資料夾。

----------------------------------------
【方法一：網頁介面上傳（最簡單，免指令）】
----------------------------------------
1. 到 https://github.com/ 登入你的帳號 spch321-sudo。
2. 右上角「+」→ New repository。
   - Repository name 建議填：321marriage-win
   - 選 Public（公開）→ Create repository。
3. 進入新 repo，點「uploading an existing file」。
4. 把本資料夾內「全部 8 個檔案」一起拖曳上傳 → Commit changes。
5. 點上方 Settings → 左側 Pages。
   - Source 選「Deploy from a branch」
   - Branch 選 main、資料夾選 /(root) → Save。
6. 等 1～2 分鐘，Pages 會顯示網址：
   https://spch321-sudo.github.io/321marriage-win/
7. 用手機開這個網址，Safari/Chrome 選「加入主畫面」，
   主畫面就會出現這顆蘋果圖示的「321 婚姻得勝者」。

----------------------------------------
【方法二：Git 指令】
----------------------------------------
  git init
  git add .
  git commit -m "321 婚姻得勝者"
  git branch -M main
  git remote add origin https://github.com/spch321-sudo/321marriage-win.git
  git push -u origin main
  然後同上開啟 Settings → Pages 發佈。

----------------------------------------
【更新版本】
----------------------------------------
  日後要更新，只要重新上傳新的 index.html（與有變動的檔案），
  Commit 後等一兩分鐘即可。手機重新整理就會自動更新，
  使用者的資料與進度會完整保留。

----------------------------------------
【小提醒】
----------------------------------------
  - 一定要用 https 的 GitHub Pages 網址開啟，PWA 安裝、
    通知、錄影片、分享等功能才會完整。
  - 若圖示沒更新，通常是瀏覽器快取；把主畫面舊圖示刪掉、
    重新「加入主畫面」即可。

國度 321 空中團契
