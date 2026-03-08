Design a modern enterprise admin platform shell layout at 1440×900px, inspired by Feishu/Lark and Notion's clean aesthetic. This is for a Chinese supply chain warehouse management system called "国材云链".

**Overall layout:**

- Page background: #F5F5F5 (warm light gray)
- Left sidebar + top header + main content area

**Left Sidebar (220px wide, white #FFFFFF background, right border 1px #F0F0F0):**
Top logo area (height 64px, white background, left padding 20px):

- Company logo icon (blue square icon) + "国材云链" bold text in #1677FF + small subtitle "供应链管理平台" in #8C8C8C 12px

Navigation menu below (each item height 44px, left padding 16px):

- Icon (20px) + label text (14px) layout
- Active item: background #E6F4FF, text+icon color #1677FF, left border 3px solid #1677FF
- Default item: text #595959, icon #8C8C8C
- Hover: background #F5F5F5

Menu structure (with section dividers as small gray labels 12px #BFBFBF uppercase):
[工作台] — active state shown, LayoutDashboard icon
— SECTION: 仓储管理 —
库位合同管理 (FileText icon)
入库管理 (PackagePlus icon)
出库管理 (PackageMinus icon)
在库管理 (Boxes icon)
装车提货 (Truck icon)
— SECTION: 监察管理 —
视频监控 (Video icon)
雷达监测 (Radar icon)
异常预警 (AlertTriangle icon) + red badge "3"
监察日志 (ClipboardList icon)
— SECTION: 财务管理 —
合同履约管控 (Handshake icon)
租金收支管理 (CreditCard icon)
财务核算 (Calculator icon)
台账归档 (Archive icon)
— SECTION: 系统管理 —
用户管理 (Users icon)
角色权限配置 (Shield icon)
基础数据配置 (Database icon)
操作日志审计 (ScrollText icon)

Bottom of sidebar (pinned): user avatar (32px circle) + name "张主管" + role "仓库主管" + logout icon

**Top Header (height 56px, white #FFFFFF, bottom border 1px #F0F0F0, horizontal padding 24px):**
Left: breadcrumb "工作台" in #262626 16px semibold
Right side (flex row, gap 16px): search icon button, bell notification icon (red dot badge), user avatar 32px

**Main content area (remaining space, background #F5F5F5, padding 24px):**
Show a preview of the dashboard page:

- Page title "工作台" H1 + greeting "早上好，张主管 👋" in #8C8C8C
- Row of 4 stat cards (white #FFFFFF, border-radius 12px, shadow: 0 2px 8px rgba(0,0,0,0.06), padding 20px 24px)
- Two rows of content cards (charts, lists) with same card style

**Card style (used throughout):**
Background: #FFFFFF
Border-radius: 12px
Shadow: 0 2px 8px rgba(0,0,0,0.06)
No border
Inner padding: 20px 24px

Style: clean, modern, professional. Inspired by Feishu/Lark. White sidebar, warm gray background, blue accent #1677FF. No dark colors except text. Generous whitespace. Rounded corners everywhere.