Design a modern enterprise dashboard home page (工作台) for a supply chain warehouse management system. Style reference: Feishu/Lark workspace — clean, data-rich, section-based layout with generous whitespace.

Canvas: 1440px wide content area (inside shell), background #F5F5F5, padding 24px.

**Page header row:**
Left: "工作台" in 22px semibold #262626 + "早上好，张主管" in 14px #8C8C8C
Right: today's date "2026年3月4日 星期三" in 13px #8C8C8C + [刷新] icon button

---

**SECTION 1 — KPI 快览 (4 equal-width stat cards, horizontal row, gap 16px):**

Each card: white #FFFFFF, border-radius 12px, shadow 0 2px 8px rgba(0,0,0,0.06), padding 20px 24px, height 110px

Card 1 — 库位占用率:

- Top row: "库位占用率" label 13px #8C8C8C + Boxes icon 16px #1677FF
- Large number: "70%" in 32px bold #262626
- Bottom: mini horizontal bar (70% blue #1677FF fill, 30% gray #F0F0F0) + "168 / 240 库位" in 12px #8C8C8C

Card 2 — 今日入库:

- Label "今日入库" + PackagePlus icon #52C41A (green)
- Large number "12" + unit "票" 16px
- Bottom: ▲3 比昨日 in green 12px

Card 3 — 今日出库:

- Label "今日出库" + PackageMinus icon #FA8C16 (orange)
- Large number "8" + unit "票"
- Bottom: ▼2 比昨日 in orange 12px

Card 4 — 未处理预警:

- Label "未处理预警" + AlertTriangle icon #FF4D4F (red)
- Large number "3" in red #FF4D4F bold 32px
- Bottom: pulsing red dot + "最新预警 2分钟前" in 12px #FF4D4F

---

**SECTION 2 — 待办事项 (full width card):**

Card header: "待办事项" H2 bold left + "查看全部 ›" link right in #1677FF 13px

Horizontal tab bar inside card: [待审核入库单 5] [待审核出库单 3] [待处置预警 3] [待核对账单 2]
Active tab: #1677FF underline, count badge in blue pill

Tab content — compact list (3 visible rows):
Each row (height 48px, bottom border 1px #F0F0F0):

- Left: colored icon circle (12px) matching type + 单号 in 13px mono #595959 + 操作描述 14px #262626
- Center: 提交人 + 时间 in 12px #8C8C8C
- Right: [去处理 →] in #1677FF 13px, hover underline

---

**SECTION 3 — two-column row (gap 16px):**

Left card (60%) — 仓储状态:
Card header: "仓储状态" + "详情 ›" link
Top mini-stats row (3 items separated by dividers):
在库总量: 1,240 吨 | 本月入库: 186 吨 | 本月出库: 143 吨
(label in 12px #8C8C8C above, value in 18px semibold #262626)

Below: horizontal grouped bar chart showing 4 product categories (铝锭/铜材/钢材/其他):
Each category: label + stacked bar (blue=正常, orange=冻结) + total amount text
Bar height 8px, border-radius 4px, gap between bars 12px

Right card (40%) — 财务快览:
Card header: "本月财务" + "详情 ›" link

Three metric rows (each 48px height, divider between):
应收总额: ¥1,280,000 — right align, 18px semibold #262626
已收金额: ¥960,000 — right, green #52C41A
逾期金额: ¥120,000 — right, red #FF4D4F with AlertCircle icon

Mini donut chart below: 3-segment (已收/未收/逾期) in blue/gray/red, center label "75% 回款率"

---

**SECTION 4 — two-column row (gap 16px):**

Left card (50%) — 近30天趋势:
Card header: "出入库趋势" + time range toggle [7天 | 30天 | 90天]
Clean line chart: two lines (入库=blue #1677FF solid, 出库=orange #FA8C16 dashed)
X-axis: dates, Y-axis: quantity. No grid lines, only horizontal subtle guides.
Legend below chart: ● 入库 ● 出库

Right card (50%) — 监察状态:
Card header: "监察状态"
Two status rows (icon + label + status indicator):
摄像头在线: Camera icon + "24 / 26 台在线" + green progress bar (92%)
雷达设备: Radar icon + "6 / 6 台正常" + full green bar (100%)

Below divider — 预警统计 (3 colored blocks side by side):
高危 [红] 1条 | 中危 [橙] 1条 | 低危 [黄] 1条
Each block: colored background (very light tint), count bold center, label below

---

**Global style rules for all cards:**

- White background, 12px border-radius, shadow 0 2px 8px rgba(0,0,0,0.06)
- Card header: section title 16px semibold #262626 + right-side "详情 ›" or action in 13px #1677FF
- Internal dividers: 1px #F0F0F0
- Numbers: use tabular/mono font for alignment
- No borders on cards, shadow only
- Spacing between sections: 16px

Overall feel: data-dense but airy, inspired by Feishu dashboard. Modern enterprise, not traditional admin. Blue #1677FF accent, warm gray #F5F5F5 background, white cards.