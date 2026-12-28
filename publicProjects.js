// Both the portfolio and the resume assistant use these public descriptions.
export const publicProjects = [
  {
    name: 'Signal Desk',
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
