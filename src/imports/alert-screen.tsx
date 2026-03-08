 在现有项目中新增一个路由 /alert-screen，实现一个全屏预警监控大屏页面。
  此页面为独立大屏，不使用现有的 Sidebar 和 Header 布局，
  使用深蓝科技风设计语言，整体风格参照数据可视化指挥大屏。

  ---

  【页面基础设置】
  - 路由：/alert-screen
  - 布局：全屏 100vw × 100vh，无滚动条，overflow hidden
  - 背景：深海蓝渐变，从 #050d1f 到 #071428，配合径向渐变高光
  - 字体：全部白色系，主色 #00d4ff（青蓝），强调色 #ffd700（金黄）
  - 卡片容器：半透明深蓝 bg rgba(6,18,45,0.7)，边框 1px solid rgba(0,200,255,0.2)，
    box-shadow: 0 0 20px rgba(0,150,255,0.1) inset
  - 整体三栏布局：左侧(28%) + 中间(44%) + 右侧(28%)，顶部标题栏高 60px，底部时间轴高 120px

  ---

  【顶部标题栏】
  - 居中大标题：「国材云链 预警监控中心」
    字体：font-size 28px，font-weight 900，letter-spacing 0.1em
    文字发光效果：text-shadow 0 0 20px rgba(0,212,255,0.8)
    左侧有小装饰线条（青蓝色横线 + 菱形端点 SVG）
  - 右上角：实时时钟（HH:mm:ss 格式，每秒更新，用 useState + useEffect 实现），
    日期「2024.03.27 星期三」，字体 monospace
  - 左上角：三个下拉选择器（联合银行辖区 / 元海监管库 / 山东冠县上海复），
    样式：透明背景，青蓝色边框，1px，高度 28px，字体 12px

  ---

  【左侧面板】上下两个图表卡片

  ▌卡片1：库存曲线图（占左侧上半部分，高约 45%）
  - 标题：「库存曲线图」左上角，字体 14px 白色粗体，左侧有青蓝色 3px 竖线装饰
  - 数据指标（小字，4 列排列）：
    · 平均周转天数：94
    · 平均仓储率：0%
    · 包括网库存：48吨
    · 今日装卸入库：0吨
  - Recharts LineChart，数据点约 10 个（03-18 到 03-26）
    三条折线：
    · 库存货值（实线，颜色 #ff6b6b，带数据点）
    · 最低控货线（虚线，颜色 #00d4ff）
    · 最低控货线110%（虚线，颜色 #ffd700）
    背景：图表区 rgba(0,0,0,0.3)，网格线 rgba(255,255,255,0.05)
    Legend 显示在图表左下方，字体 11px

  ▌卡片2：吞吐曲线图（占左侧下半部分，高约 40%）
  - 标题：「吞吐曲线图」
  - 指标：显示「03-18 吞吐 2+ 91」
  - Recharts AreaChart，背景蓝色渐变填充，颜色 #00d4ff
    曲线平滑（type="monotone"），fill 用 LinearGradient 从 rgba(0,212,255,0.4) 到 透明

  ---

  【中间面板】核心预警状态区

  ▌顶部：已处理预警数
  - 居中显示「已处理预警」文字，字体 16px，颜色 rgba(255,255,255,0.7)
  - 大数字「8」，font-size 72px，font-weight 900，颜色白色，
    text-shadow 0 0 30px rgba(0,212,255,0.6)
  - 下方盾牌图标（Lucide ShieldCheck，48px，颜色 #00d4ff，带光晕）

  ▌中部：五类预警气泡（半圆弧排列）
  五个圆形气泡，使用绝对定位摆成扇形弧：
    位置分布（从左到右弧形排列，中间低两侧高）：
    1. 设备故障（颜色 #ff6b35，数量 0）
    2. 提货超发（颜色 #00d4ff，数量 0）
    3. 库存风险（颜色 #4ecb71，数量 0，居中，略大）
    4. 风险上报（颜色 #ffd700，数量 0）
    5. 行为异常（颜色 #b37feb，数量 1）

    每个气泡样式：
    - 外圆 w-20 h-20，边框 2px solid 对应颜色，圆形
    - 背景 rgba(对应颜色, 0.15)，带 box-shadow glow 效果
    - 内部：数字（font-size 28px，bold）+ 标签（font-size 11px）
    - hover 时放大 1.1x，transition 0.2s

  ▌底部发光平台
  气泡下方有一个椭圆形发光平台装饰：
    使用 div + border-radius 50%，
    width 360px，height 40px，
    background: radial-gradient(ellipse, rgba(0,150,255,0.4) 0%, transparent 70%)
    box-shadow: 0 0 40px rgba(0,150,255,0.3)

  ---

  【右侧面板】上下两个信息卡片

  ▌卡片1：仓单动态（上半部分，高约 40%）
  - 标题：「仓单动态」
  - 表格 4 列：仓单编号 / 品名 / 重量 / 操作时间 / 状态
    行高 32px，字体 12px，颜色 rgba(255,255,255,0.8)
    奇偶行背景区分：rgba(0,100,200,0.1) / 透明
    表头：rgba(0,150,255,0.2)，字体颜色 #00d4ff
    静态展示 5 行数据（螺纹钢、线材、盘螺等品名，重量 1000-5000 吨）

  ▌卡片2：预警列表（下半部分，高约 55%）
  - 标题：「预警列表」
  - 列表项，每项包含：
    · 时间轴（产生时间 → 处理时间，字体 11px，颜色 rgba(255,255,255,0.5)）
    · 预警详情文字，字体 12px，颜色 rgba(255,255,255,0.85)，最多 2 行
    · 状态 Badge：「已处理」（绿色 #4ecb71），「处理中」（蓝色 #00d4ff），「待处理」（橙色 #ffa940）
  - 静态展示 4 条预警记录，内容包含风险上报、行为异常等类型
  - 每条记录底部有 1px 分隔线 rgba(255,255,255,0.05)

  ---

  【底部时间轴区域】各业务类预警平均处理时间

  - 标题文字「各业务类预警平均处理时间」居中，字体 13px，颜色 rgba(255,255,255,0.6)
  - 横向排列 5 个仪表盘圆圈：设备故障 / 行为异常 / 提货超发 / 库存风险 / 风险上报
    每个圆圈：
    · 外框：SVG 圆环，stroke-dasharray 实现进度效果，颜色对应各类别颜色
    · 内部：数字（粗体）+ 单位「秒」（小字）
    · 下方：类别标签，字体 11px
    · 数值分别为：0s / 6s / 0s / 0s / 3s

  ---

  【技术实现要点】
  - 实时时钟使用 setInterval，组件卸载时 clearInterval
  - 所有 CSS glow/neon 效果用 Tailwind 的 style 属性或 className 内联
  - Recharts 图表 ResponsiveContainer 包裹，背景透明（transparent）
  - 发光效果：box-shadow 多层叠加，如 "0 0 10px #color, 0 0 20px #color, 0 0 40px #color"
  - 页面整体使用 position relative，内部发光装饰元素用 absolute 定位

  ---

  【在 App.tsx 中添加路由】
  import { AlertScreen } from './app/pages/AlertScreen';
  <Route path="/alert-screen" element={<AlertScreen />} />

  同时在 Sidebar.tsx 的监察管理分组中添加菜单项：
  { icon: Monitor, label: "预警大屏", path: "/alert-screen" }