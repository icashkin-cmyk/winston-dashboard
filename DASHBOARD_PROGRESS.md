# 溫士頓醫藥研究與商務儀表台｜進度與第二意見檢查包

文件狀態：候選儀表台第一版進度紀錄
建立時間：2026-12-10（Asia/Taipei）
任務四態：**完成但有疑慮**
用途：提供第二意見檢查，不代表正式採用、正式部署或 Runtime 正式生效。

## 1. 任務目的與範圍

本儀表台將溫士頓醫藥第一輪企業研究成果整理成可持續更新的研究與商務工作介面。範圍包含產品逐項資料、公司策略、製造與設備工程、新訂單公開線索、來源追溯及研究缺口。

本輪只接入既有研究專案中的 Markdown 與 CSV，不補造內部設備、產能、OEE、品質 KPI、客戶關係、正式報價或成交訂單。

## 2. 治理與來源對齊

| 欄位 | 實際值 | 狀態 |
|---|---|---|
| Repository | `https://github.com/icashkin-cmyk/miko-manus-governance.git` | 已唯讀讀取 |
| 目標分支 | `manus/governance-acceptance-hardening-v0.1.1` | 已唯讀讀取 |
| HEAD | `d9469ed072f9d3f963a02866f9481e491c91caef` | 已確認 |
| VERSION | `1.2.72` | 已確認 |
| manus-core | `manus-core v1.74` | 已讀取遠端分支文件 |
| 正本版本 | `1.2.72` | 已確認 |
| Project Instructions | `NOT_READ` | 已定位候選檔案，未讀取正文 |
| Skill inventory | `UNKNOWN` | 已取得治理分支檔案樹，未完成數量統計 |
| Runtime | Webdev 預覽 running，port 3000 listening | 已確認 |
| 正式採用 | 未宣稱 | 未執行 |

治理核對限制：Repository、Branch、HEAD、VERSION 與 manus-core 已核對；Project Instructions 正文與完整 Skill inventory 尚未完成讀取，因此本文件不宣稱治理來源已完整對齊。

## 3. 已完成的儀表台功能

### 3.1 研究總覽

首頁顯示研究狀態、產品目標、已讀入樣本、公開機會線索、研究缺口、產品完成度、訂單驗證狀態與工程能力待取得狀態。

首頁明確顯示：

- 產品目標：120 項。
- 第一輪已讀入樣本：18 項。
- 公開機會線索：7 筆。
- 產品資料進度：18／120，約 15%。
- 7 筆機會均為公開線索，不是成交訂單或正式 RFQ。

### 3.2 產品逐項主檔

目前建立 120 筆唯一 Product ID：

- 18 筆既有第一輪樣本資料。
- 102 筆待盤點項目，狀態為 `NOT_RUN`。
- 待盤點項目使用 `UNKNOWN`、`NOT_FOUND` 或 `NOT_RUN`，沒有用推測填補未知欄位。

產品頁可依下列欄位篩選：

- Product ID、產品名稱或描述文字搜尋。
- 產品分類。
- 研究狀態。
- 證據層級。
- TFDA 對應狀態。

產品表顯示產品名稱、Product ID、分類、研究狀態、證據層級、TFDA 對應、逐筆來源與下一步驗證事項。

### 3.3 公司策略

策略頁不只呈現正向敘事，已拆成：

- 成長機會：眼用無菌與特殊劑型 CDMO、東南亞註冊與供應鏈支援。
- 競爭壓力：既有 CMO／CDMO 與客戶自製安排。
- 營運風險：產品與藥證主檔未完成、內部產能與品質證據未知。

每項策略資料均包含主張、證據層級與驗證條件。

### 3.4 新訂單機會

目前接入 7 筆公開線索：

- Curative Biotechnology。
- Santen Pharmaceutical。
- Formosa Pharmaceuticals 與區域夥伴。
- Samil Pharm。
- 台灣塩野義歷史合作重啟線索。
- 泰國 GINPOL GEL 商業化與區域合作線索。
- 中小型藥商 CDMO／技術移轉市場探索。

每筆線索包含目標、目標類型、公開需求訊號、適配判斷、首次行動、驗證閘門、風險、狀態與逐筆來源。

狀態仍為 `OPEN_RESEARCH`、`MONITOR_AND_TEST` 或 `RESTART_CHECK` 等研究階段，不代表已聯繫、已報價、已簽約或已成交。

### 3.5 製造與設備工程

工程頁涵蓋五個面向：

1. 製造：劑型、產線、批量、換線時間與交期。
2. 廠務：無菌區、HVAC、純水、壓縮氣體、環境監測與 CCS。
3. 自動化：PLC、SCADA、MES、電子批記錄與資料完整性。
4. 設備可靠度：MTBF、MTTR、預防保養、備品與校正。
5. 成本：單批成本、換線損失、能源、人力、報廢與品質成本。

內部設備數量、實際產能、OEE、品質 KPI、APS、環境監測與批放行資料均未被補造。

### 3.6 來源與研究缺口

目前建立 10 筆來源資料。產品與機會均以穩定 `sourceIds` 指向來源資料，來源資料包含來源 ID、標題、來源類型、證據層級、查閱日期與 URL。

目前缺口代碼均有實際資料：

- `PARTIAL`：產品逐項清冊與 TFDA 對應尚未完成。
- `NOT_FOUND`：GINPOL GEL 泰國註冊細節尚未取得。
- `NOT_RUN`：自動化與資料完整性盤點尚未執行。
- `UNKNOWN`：候選客戶現行需求與訂單狀態未知。
- `BLOCKED`：內部設備、產能與品質 KPI 需要公司內部資料負責方提供，外部研究工作區沒有該資料權限。

## 4. 主要檔案

| 檔案 | 用途 |
|---|---|
| `client/src/pages/Home.tsx` | 儀表台頁面、導覽、篩選、來源連結與各研究頁 |
| `client/src/data.ts` | 120 筆產品、7 筆機會、策略、工程、來源與缺口資料 |
| `client/src/index.css` | 儀表台視覺樣式與響應式版面 |
| `client/public/manus-routes.json` | Webdev 路由清單 |
| `client/index.html` | 繁體中文 HTML 語系與頁面標題 |
| `TODO.md` | 第一版已完成項目與尚未完成研究成果 |
| `DASHBOARD_PROGRESS.md` | 本第二意見檢查包 |

## 5. 驗收命令與實際結果

### 5.1 自動測試

執行命令：

```bash
pnpm test
```

實際結果：

```text
Test Files  2 passed (2)
Tests       8 passed (8)
Exit Code   0
```

### 5.2 TypeScript 檢查

執行命令：

```bash
pnpm check
```

實際結果：

```text
Exit Code 0
```

### 5.3 靜態建置

執行命令：

```bash
pnpm build:static
```

實際結果：

```text
Exit Code 0
```

建置仍顯示模板提示：

```text
<script src="/api/platform/config.js"> ... can't be bundled without type="module" attribute
```

此提示未造成建置失敗，仍需由第二意見判斷是否應在後續版本處理。

### 5.4 HTTP 與路由

已驗證：

```text
GET /                  HTTP 200
GET /manus-routes.json HTTP 200
```

路由內容：

```json
{"routes":[{"path":"/","title":"溫士頓醫藥研究與商務儀表台"}]}
```

### 5.5 資料一致性

以 TypeScript 執行資料核對：

```text
products: 120
uniqueProductIds: 120
opportunities: 7
sources: 10
missingProductSources: 0
missingOppSources: 0
gapCodes: BLOCKED, NOT_FOUND, NOT_RUN, PARTIAL, UNKNOWN
blockedItems: 1
notRunItems: 1
```

資料一致性核對結果：PASS。

### 5.6 Webdev Runtime 與診斷

已確認：

```text
web state: running
port: 3000
port_status: listening
TypeScript diagnostics: registered=true
managed_by: sandbox
```

最新啟動事件已出現 Vite ready。Runtime 日誌仍保留早期修正前的重複匯入 traceback 與一次歷史 `ELIFECYCLE` 紀錄；該歷史紀錄不影響本輪 `pnpm test`、`pnpm check`、`pnpm build:static` 或目前服務啟動結果。

## 6. 本機檔案雜湊

以下為最後一次唯讀核對結果：

```text
e62eb9195f383495d7e1b4c1116825428dfb2d21b2c135914336177e24f4b1d8  client/src/pages/Home.tsx
a592f2e319d5b5e835f1941b9fd2c711443c568690221565effe27f0e679d8dd  client/src/index.css
ca70ba8f8dac7cbaddea48b2f67d6f06dffe3ea7e964802b00698b2e4c92e6db  client/src/data.ts
3231e0f29ebcca2db61df386de4d4e37d4e66709ddea12a65606c7d036a98f38  client/public/manus-routes.json
732161e1e011e50e2e1c56c03c1c81bb98e96afa6c7f6674bec9ae207cd9685f  TODO.md
```

## 7. 目前未完成與第二意見應檢查項目

1. Project Instructions 正文尚未完整讀取，治理正本完整對齊仍為 `NOT_READ`。
2. Skill inventory 尚未完成實際數量統計，狀態為 `UNKNOWN`。
3. 尚未用瀏覽器實際點擊導覽、產品搜尋、五種篩選、來源連結與行動版導覽。
4. 尚未完成 20 頁官網產品分頁去重與 120 項產品逐項 TFDA 藥證核對。
5. 尚未取得公司內部 GMP／GDP、設備、廠務、產能、OEE、品質 KPI、APS、環境監測與批放行資料。
6. 尚未核實候選客戶的現行製造商、第二來源政策、現行採購需求、正式 RFQ 或成交狀態。
7. 建置模板的 `config.js` `type="module"` 警告尚未處理。
8. Runtime 日誌中的歷史錯誤與 `ELIFECYCLE` 是否需要清理，待第二意見判斷。

## 8. 保存、版本與授權狀態

| 項目 | 狀態 |
|---|---|
| 本機檔案保存 | 已完成 |
| 檔案讀回 | 已完成 |
| Commit | 未執行 |
| Push | 未執行 |
| Merge | 未執行 |
| Checkpoint | 未執行 |
| Release | 未執行 |
| Deploy | 未執行 |
| Runtime 正式生效 | UNKNOWN；目前只有預覽 Runtime running |
| Project Settings 保存 | 未宣稱 |
| 正式採用 | 未宣稱 |
| 獨立第二意見 | 尚待外部第二意見檢查 |

## 9. 請第二意見優先裁決

請優先判斷以下事項：

1. `BLOCKED` 用於內部資料權限缺口是否符合治理定義，或應改為 `UNKNOWN`／`NEED_DATA`。
2. 產品與機會目前的 `sourceIds` 逐筆追溯設計是否足夠，或需要把來源 ID、主張、證據摘錄與查閱日期進一步拆成 evidence ledger。
3. 120 項產品中 102 項 `NOT_RUN` 的資料呈現是否會被誤讀為已完成 120 項盤點。
4. 建置的 `config.js` `type="module"` 警告是否應列為下一輪修正。
5. Runtime 歷史 traceback 與 `ELIFECYCLE` 是否只需保留為歷史證據，或應清理後再做一次冷啟動驗收。
6. Project Instructions 與 Skill inventory 完整讀取後，是否允許進入 checkpoint／Commit／Push 或仍需治理審查。

## 10. 結論

本輪候選儀表台已完成第一版程式、資料接入、資料狀態標示與自動化檢查。研究內容仍是第一輪基準研究，產品逐項證據、內部工程能力與真實商務需求尚未完成。沒有執行 Commit、Push、Checkpoint、Deploy、Release 或正式採用。

流程鎖：通過 8／降級 1／UNKNOWN 2。
