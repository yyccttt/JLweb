// Both the portfolio and the resume assistant use these public descriptions.
export const lifeNuvaSites = [
  { url: 'https://lifenuva.com/', label: '访问品牌官网' },
  { url: 'https://members.lifenuva.com/', label: '访问会员站' },
]

export const publicProjects = [
  {
    name: '知阶学习助手',
    type: '贵州高考自习室',
    url: 'https://zhijietiku.cn/',
    requiresLogin: true,
    summary: '面向贵州高考考生，将随堂练习、历年真题和 AI 答疑放在同一学习平台，覆盖数学、物理、化学、生物和地理。',
    work: [
      '按年份和科目组织真题，在浏览器中保存练习进度，方便考生继续上次的练习。',
      '接入 DeepSeek，结合题目、图表说明和近期对话生成解答，支持围绕同一道题连续追问。',
      '开发题库管理和学习统计后台，支持编辑试题、管理账号和按科目查看答题情况。',
    ],
    outcomes: ['通过 GitHub Actions 自动构建、测试并部署到阿里云。测试失败时停止发布，上线检查失败时自动尝试回滚。'],
    stack: ['Vue 3', 'Pinia', 'Vite', 'Node.js', 'SQLite', 'DeepSeek', 'GitHub Actions', '阿里云'],
  },
  {
    name: 'BrewWise',
    type: '酿造实验管理与 AI 知识助手',
    url: 'https://brewwise.zhijietiku.cn/',
    label: '体验 BrewWise',
    summary: '面向酿造学习者，把配方、操作记录和传感器曲线放在同一个实验批次里，方便复盘发酵过程。在线演示默认使用模拟数据。',
    work: [
      '开发酒类知识库，接入 DeepSeek，让用户围绕当前酒款提问并查看参考资料。',
      '支持导入和导出 BeerJSON 配方，按批次记录发酵阶段、异常处理过程和实验结果。',
      '开发 ESP32 数据接收接口，在手机和电脑上展示温度、pH 和 CO₂ 浓度趋势，支持查看告警和导出监测数据。',
    ],
    outcomes: ['部署到阿里云独立子域名，使用 GitHub Actions 自动测试和发布。新版本启动检查失败时自动回滚。'],
    stack: ['React', 'Vite', 'Node.js', 'WebGL', 'GSAP', 'DeepSeek', 'ESP32', 'GitHub Actions', '阿里云'],
  },
  {
    name: 'Signal Desk',
    url: 'https://ai-stock-analyzer-frontend-mgio.onrender.com/',
    siteLabel: 'Signal Desk',
    type: 'AI 美股行情分析工作台',
    summary: '将行情快照整理成中英文分析报告，支持同时对比 2 至 5 只股票，方便用户核对不同标的的价格变化和成交量。',
    work: [
      '批量获取并缓存行情，计算日内振幅、涨跌幅和股价在近 52 周区间内的位置。',
      '接入 DeepSeek 生成结构化分析。模型不可用时自动切换到规则评估，并在报告中说明分析来源。',
      '在浏览器保存自选股和近期报告，支持导出 JSON，也可选用 Supabase 同步报告。',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'DeepSeek', 'Supabase', 'Vitest'],
  },
  {
    name: 'BrewGuard',
    type: '酿酒车间发酵监测与预警平台',
    summary: '围绕发酵批次管理检测记录，让车间人员在大屏上查看指标走势、发现异常，并按批次导出质检报告。',
    work: [
      '支持手动录入和 CSV、Excel 批量导入，按批次设定温度、pH 和酒精度的上下限。',
      '用 FastAPI 校验检测值，通过 WebSocket 推送新数据和超限告警，用 ECharts 展示趋势。',
      '接入 DeepSeek 解答酿酒知识问题，支持按角色分配操作权限和导出 PDF 质检报告。',
    ],
    stack: ['Python', 'FastAPI', 'Tortoise ORM', 'SQLite', 'Vue 3', 'TypeScript', 'WebSocket', 'ECharts', 'DeepSeek'],
  },
  {
    name: 'JLweb',
    url: 'https://yyccttt.github.io/JLweb/',
    siteLabel: 'JLweb · 当前简历',
    type: '3D 交互简历与 AI 分身',
    summary: '访客可以转动 3D 人物、切换视角浏览经历，也可以直接向 AI 分身提问，了解我在项目中承担的工作。',
    work: [
      '使用 React Three Fiber 加载 GLB 人物模型，将简历导航与相机位置联动。',
      '通过 Node.js 服务调用 DeepSeek，结合简历资料和近期对话，以第一人称回答访客问题。',
      '为手机预加载轻量模型，按需加载项目图片和视频。模型加载失败时，访客仍可浏览简历。',
    ],
    outcomes: ['移动端模型约 1.27 MB。四张企业案例图转为 WebP 后，总体积从约 4.15 MB 降至 106 KB。'],
    stack: ['React', 'Vite', 'Three.js', 'React Three Fiber', 'Node.js', 'DeepSeek', 'GitHub Actions', 'GitHub Pages', 'Render'],
  },
]
