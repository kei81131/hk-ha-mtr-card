# HK HA MTR Card

Home Assistant Dashboard Custom Card，用全圖像化 Card Editor 設定港鐵路線、車站及方向，並於使用者撳查詢按鈕後先讀取港鐵 Next Train Open Data。

## 主要功能

- Card Editor 全 GUI 選擇路線、車站及方向，毋須手動輸入港鐵代碼
- 可建立多個固定查詢按鈕，例如「返屋企」、「去公司」
- Dashboard 載入時不會自動查詢
- 撳按鈕後立即查詢，預設每 30 秒更新
- 預設 15 分鐘後自動停止，亦可手動按「停止更新」
- 同一個瀏覽器分頁透過 `sessionStorage` 保留未過期查詢
- 每個方向最多顯示四班列車
- 顯示目的地、月台、預計到站／開出時間、剩餘分鐘
- 支援東鐵綫 `timetype`（到站／開出）及 `route=RAC`（經馬場）提示
- 處理延誤、特別列車安排、空資料、HTTP 429 及 HTTP 500
- 自動配合 Home Assistant Light／Dark Theme 及手機版面

## 支援路線

- 機場快綫
- 東涌綫
- 屯馬綫
- 將軍澳綫
- 東鐵綫
- 南港島綫
- 荃灣綫
- 港島綫
- 觀塘綫
- 迪士尼綫

初版不包括輕鐵及高鐵。

## 安裝

### HACS Custom Repository

1. 將本專案放到 GitHub repository。
2. 開啟 HACS，右上角選單選擇 **Custom repositories**。
3. 加入 repository URL，Category 選擇 **Dashboard**。
4. 下載 **HK HA MTR Card**。
5. 確認 Dashboard Resource 已加入：

```text
/hacsfiles/hk-ha-mtr-card/hk-ha-mtr-card.js
```

### 手動安裝

1. 將 `hk-ha-mtr-card.js` 放到：

```text
/config/www/community/hk-ha-mtr-card/hk-ha-mtr-card.js
```

2. 在 **Settings → Dashboards → Resources** 加入 JavaScript Module：

```text
/local/community/hk-ha-mtr-card/hk-ha-mtr-card.js?v=1.0.0
```

3. 清除瀏覽器快取並重新載入 Home Assistant。
4. 在 Card Picker 選擇 **HK HA MTR Card**，使用圖像化編輯器加入查詢按鈕。

## 最簡設定

```yaml
type: custom:hk-ha-mtr-card
title: 港鐵下一班車
session_key: auto
update_interval: 30
session_minutes: 15
max_trains: 4
queries: []
```

`queries: []` 代表尚未設定查詢，建議直接用 Card Editor 建立。

## YAML 範例

```yaml
type: custom:hk-ha-mtr-card
title: 港鐵下一班車
session_key: auto
update_interval: 30
session_minutes: 15
max_trains: 4
queries:
  - id: home
    name: 返屋企
    line: TKL
    station: TKO
    direction: UP
  - id: office
    name: 去公司
    line: TKL
    station: TKO
    direction: DOWN
  - id: both
    name: 睇晒兩邊
    line: EAL
    station: SHT
    direction: BOTH
```

方向值：

- `UP`
- `DOWN`
- `BOTH`

## 查詢運作方式

- 冇已儲存 browser session 時，載入 Card 不會發出 API request。
- 撳查詢按鈕後立即讀取一次，之後按 `update_interval` 更新。
- 轉換查詢按鈕會終止舊 request，並重新計算 `session_minutes`。
- 按「停止更新」會立即停止 timer、取消 request 並刪除 browser session。
- 同一個瀏覽器分頁切換 View 或重新載入後，未過期 session 可以恢復。
- 不同瀏覽器、分頁或裝置各自擁有 session。
- 如需跨裝置共享資料，應將查詢移到 Home Assistant backend、Node-RED 或自訂 Integration。

## 倒數計算

港鐵 Data Dictionary v1.7 將 `ttnt`、`valid` 及 `source` 列作 Dummy / N/A。因此本 Card 不使用 `ttnt`，而是以每班列車的 `time` 對 API `curr_time` 計算剩餘分鐘，並按收到回應後經過的時間更新畫面。

## 官方資料來源

- DATA.GOV.HK：Real-time MTR train information  
  `https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data`
- Next Train API Specification v1.6  
  `https://opendata.mtr.com.hk/doc/Next_Train_API_Spec_v1.6.pdf`
- Next Train Data Dictionary v1.7  
  `https://opendata.mtr.com.hk/doc/Next_Train_DataDictionary_v1.7.pdf`

## 注意

- 此 Card 由 Dashboard 使用者的瀏覽器直接連接 `rt.data.gov.hk`。
- 如某部裝置不能查詢，請檢查 DNS、AdGuard、防火牆、瀏覽器內容封鎖或網絡是否容許連接該網域。
- 公開 API 可能隨時更改；港鐵增加新站或新路線後，需要更新 Card 內置車站表。
- 此專案並非港鐵官方產品，列車資料及服務通告以港鐵官方資訊為準。
