# Web Video Downloader

## 專案介紹
**Web Video Downloader** 是一個簡單的影片下載工具，使用者可以輸入影片頁面的網址，工具會自動解析該頁面並提供影片下載功能。

### 功能特色
1. **影片下載**：支援從指定的影片頁面抓取 `.mp4` 格式的影片。
2. **簡單易用**：只需輸入影片網址，點擊按鈕即可下載。
3. **即時回應**：若無法找到影片或發生錯誤，會即時提示使用者。

---

## 系統架構
該專案基於 **Vercel Serverless Functions**，前端使用靜態 HTML，後端使用 Node.js 處理影片抓取與下載。

### 專案目錄結構
- **`index.html`**：前端頁面，提供使用者輸入網址與下載影片的功能。
- **`api/download.js`**：後端伺服器函數，負責抓取影片頁面並解析 `.mp4` 影片連結。
- **`vercel.json`**：Vercel 配置檔案，定義路由與部署設定。

---

## 使用技術

1. **前端**：
	- HTML5
	- JavaScript (ES6+)
2. **後端**：
	- Node.js
	- Axios：用於發送 HTTP 請求。
	- Cheerio：用於解析 HTML，提取影片連結。
3. **部署**：
	- Vercel：提供 Serverless Function 與靜態資源託管。

---

## 部署與執行

### 本地開發
1. 安裝依賴：
	```bash
	npm install
	```
2. 啟動本地開發伺服器：
	```bash
	npm run vercel-dev
	```
3. 開啟瀏覽器並訪問 [http://localhost:3000](http://localhost:3000)。

### 部署至 Vercel
1. 使用以下指令部署：
	```bash
	npm run deploy
	```
2. 部署完成後，Vercel 會提供公開的 URL。