# 豪Lau 科技 ☕ 開店第一天

兩位客人都想喝美式。五美元只賣出一杯，便宜五毛能多賣一杯。到了下午四點，整家店還會多賺嗎？

**[下載教材 ZIP](https://github.com/johnnyHwang1902/ai-coffee-lab/archive/refs/heads/main.zip)**　解壓縮後打開資料夾，點兩下 **index.html**。也可以在本頁按綠色 **Code → Download ZIP**。GitHub 上直接點檔名只會看到原始碼。請在電腦用瀏覽器開啟解壓後的檔案。無須安裝、登入或提供金鑰。

這是影片第一天的離線試算版。它含原始客人名單、店長答覆與結帳規則。三間店的 3D 場景、付費模型連線和跨日競賽留在製作端。重新整理就會重設。

## 跟 Johnny 做一次

1. **試賣**　按「試賣兩杯」。第一位飲料預算 $6.14，另買 $6 可頌。第二位只有 $4.60。把美式從 $5 調為 $4.50，再按一次。收款應從 $11 變 $15。這裡只看兩位的收款，未扣成本。
2. **請店長**　選「用影片的決定」就能對答案。想自己請 AI 當店長，按「複製開店單」，貼到新的 ChatGPT 對話。只給 [開店單](店長開店單.txt)，別把名單跟答案給它。把它回覆的整段 JSON 貼回右欄，按「套用決定」。複製失敗時選取左欄文字，按 ⌘ C 或 Ctrl C。格式錯誤可請模型照原欄位重答。AI 回覆可能不同。
3. **結帳**　影片的決定會把美式設回 $5。按「跑完第一天」應有 **247 位進店、196 杯成交、營業損益 +$505.46**。按下方明細能查個別客人沒買的原因。
4. **只改一件事**　留在結帳頁，只改美式到 $4.50 再跑。207 杯，+$528.09，比原本多 $22.63。每次從同一天早上開始。打開「調整模擬人數與成本」可試另一種店況，100% 才是原名單。

## 想用一段指令下載並開啟？

以下跟手動下載二選一。只下載這個專案到個人資料夾內的新目錄、解壓、交給預設瀏覽器開啟。無需管理員權限。

**Mac**　打開「終端機」，整段貼上後按 Return。

```sh
d="$(mktemp -d "$HOME/Downloads/CoffeeLab.XXXXXX")" &&
curl -fL https://github.com/johnnyHwang1902/ai-coffee-lab/archive/refs/heads/main.zip -o "$d/lesson.zip" &&
ditto -x -k "$d/lesson.zip" "$d" &&
open "$d/ai-coffee-lab-main/index.html"
```

**Windows**　開啟 PowerShell，整段貼上後按 Enter。

```powershell
$d = Join-Path $HOME ("CoffeeLab-" + [guid]::NewGuid().ToString("N"))
New-Item -ItemType Directory -Path $d -ErrorAction Stop | Out-Null
Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/johnnyHwang1902/ai-coffee-lab/archive/refs/heads/main.zip' -OutFile "$d/lesson.zip" -ErrorAction Stop
Expand-Archive -LiteralPath "$d/lesson.zip" -DestinationPath $d -ErrorAction Stop
Start-Process -FilePath "$d/ai-coffee-lab-main/index.html"
```

## 這間店怎麼算

- 早上八點到下午四點。櫃台和咖啡師分早晚班，各班含開收店 4.25 小時。時薪分別 $20、$21，合計 $348.50 一天。支援三小時另加 $60。租金水電一天 $134。
- [首日名單](首日名單.json) 是模擬資料。基準每小時 30、54、40、25、32、24、19、16 位，合計 240。週一乘 0.9，各小時另有約 ±21% 波動。首日用固定種子 785585447 生成。arrival 是開店後秒數，item 的 0、1、2 依序為濃縮、美式、拿鐵。budget 和 pastryBudget 分別是飲品和可頌預算，單位美分。patience 是願等的秒數。
- 依序檢查價格、材料、預估取餐時間。可頌售完仍能買飲料。細節見開店單。[原始回覆](原始回覆.txt) 中的 500 指 $5，trays 是盤數，一盤有六個。
- 營業損益從銷售扣掉實耗、報廢、員工薪水、租金水電及刷卡費。未用完且可留的材料算庫存，所以打烊現金與損益不同。$10,000 是周轉金，未計選址、押金、裝潢、設備、店長本人薪資、稅及回頭客。這是情境試算，不能用來預測真店獲利。
- [Moe Coffee 菜單](https://moecoffee.coffee/order/moe-coffee-kanas-st-4195-suite-104-kanas-st) 作為當地價格參考。[Square 交易報告](https://squareup.com/us/en/press/fall-restaurant-report-2024) 用來選尖峰時段。[咖啡店排班訪談](https://perfectdailygrind.com/2019/05/a-cafe-owners-guide-to-scheduling/) 提供尖峰重疊排班的做法。實際人數、價格區間、耐心、工時與成本都是本片設定。

## 進一步自己做

把解壓縮的資料夾複製一份，用 Codex 開啟副本。可從下面這段開始。這是教學用改寫，產生的畫面會不同。

> 請先閱讀 index.html 的 base、traffic、simulate 和首日名單。另存新檔，不要覆寫教材。用 Three.js 做一間能轉動視角的咖啡廳，設入口、櫃台、吧台和取杯處。先把前兩位客人的進店、排隊、離開或取杯演出來，行為要跟 simulate 一致。先核對美式定價 500 和 450 美分時兩人分別付了多少，再跑一整天核對 196 杯和 50546 美分。保留每筆未成交原因。不要連接外部帳號。
