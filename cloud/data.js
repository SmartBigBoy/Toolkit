// 站点链接配置。
// 未配置的产品会使用腾讯云官网。
window.PARTNER_LINKS = window.PARTNER_LINKS || {};

window.CATEGORIES = [
  { id: 'compute', name: '计算与存储' },
  { id: 'db', name: '数据库' },
  { id: 'net', name: '网络与安全' },
  { id: 'media', name: '音视频与通信' },
  { id: 'dev', name: '开发与效率' },
  { id: 'ai', name: 'AI 与数据' },
  { id: 'biz', name: '企业应用' }
];

window.FEATURED = [
  {
    id: 'lighthouse',
    code: 'LH',
    name: '轻量应用服务器',
    note: 'Lighthouse',
    desc: '建站、博客、小程序后端，开箱即用，适合第一次上云。',
    tag: '入门推荐',
    cta: '查看轻量服务器',
    points: ['开箱即用，建站 / 博客 / 小程序后端', '第一次上云也能快速上手', '配置与流量套餐清晰，适合第一次上云'],
    url: 'https://cloud.tencent.com/product/lighthouse'
  },
  {
    id: 'cvm',
    code: 'CVM',
    name: '云服务器',
    note: 'Cloud Virtual Machine',
    desc: '通用、计算、GPU 多场景，按需弹性伸缩，业务增长不用换环境。',
    tag: '热门推荐',
    cta: '查看云服务器',
    points: ['通用、计算、GPU 多场景', '按需升降配，业务增长不用换环境', '3 年 / 5 年特惠可锁长周期低价'],
    url: 'https://cloud.tencent.com/product/cvm'
  },
  {
    id: 'cvm-term',
    code: '3Y/5Y',
    name: '3 年 / 5 年特惠',
    note: '长周期机型',
    desc: '长周期锁定低价，适合稳定运行、长期在线的业务。',
    tag: '长周期',
    cta: '查看特惠机型',
    points: ['长周期锁定低价', '适合稳定在线、长期运行的业务', '与 CVM 共用活动入口'],
    url: 'https://cloud.tencent.com/product/cvm'
  }
];

window.PRODUCTS = [
  /* 计算与存储 */
  {
    id: 'lighthouse', code: 'LH', name: '轻量应用服务器', en: 'Lighthouse', cat: 'compute',
    desc: '建站、博客、小程序后端的开箱即用云服务器。', hot: true,
    url: 'https://cloud.tencent.com/product/lighthouse'
  },
  {
    id: 'cvm', code: 'CVM', name: '云服务器', en: 'Cloud Virtual Machine', cat: 'compute',
    desc: '通用、计算、GPU 多场景，按需弹性伸缩。', hot: true,
    url: 'https://cloud.tencent.com/product/cvm'
  },
  {
    id: 'cbs', code: 'CBS', name: '云硬盘', en: 'Cloud Block Storage', cat: 'compute',
    desc: '高性能块存储，随云服务器弹性扩展。',
    url: 'https://cloud.tencent.com/product/cbs'
  },
  {
    id: 'cos', code: 'COS', name: '对象存储', en: 'Cloud Object Storage', cat: 'compute',
    desc: '图片、备份与静态资源的海量存储。',
    url: 'https://cloud.tencent.com/product/cos'
  },
  {
    id: 'hai', code: 'HAI', name: '高性能应用服务', en: 'HAI', cat: 'compute',
    desc: '开箱即用的 GPU 环境，适合 AI 推理与开发。',
    url: 'https://cloud.tencent.com/product/hai'
  },

  /* 数据库 */
  {
    id: 'db', code: 'DB', name: '数据库', en: 'MySQL / Redis / …', cat: 'db',
    desc: '关系型、缓存、文档与分布式数据库，一次配齐。',
    url: 'https://cloud.tencent.com/product/cdb',
    links: [
      { name: 'MySQL', url: 'https://cloud.tencent.com/product/cdb' },
      { name: 'Redis', url: 'https://cloud.tencent.com/product/crs' },
      { name: 'SQL Server', url: 'https://cloud.tencent.com/product/sqlserver' },
      { name: 'MongoDB', url: 'https://cloud.tencent.com/product/mongodb' },
      { name: 'PostgreSQL', url: 'https://cloud.tencent.com/product/postgres' },
      { name: 'CynosDB', url: 'https://cloud.tencent.com/product/cynosdb' },
      { name: 'MariaDB', url: 'https://cloud.tencent.com/product/tdsql' },
      { name: 'TDSQL', url: 'https://cloud.tencent.com/product/tdsql' }
    ]
  },
  {
    id: 'es', code: 'ES', name: 'Elasticsearch', en: 'Elasticsearch', cat: 'db',
    desc: '日志检索、全文搜索与数据分析。',
    url: 'https://cloud.tencent.com/product/es'
  },
  {
    id: 'lightdb', code: 'LDB', name: '轻量数据库', en: 'Lighthouse Database', cat: 'db',
    desc: '轻量业务场景的低成本数据库。',
    url: 'https://cloud.tencent.com/act/pro/lighthouse2021'
  },

  /* 网络与安全 */
  {
    id: 'waf', code: 'WAF', name: 'Web 应用防火墙', en: 'WAF', cat: 'net',
    desc: '防 SQL 注入、XSS 与恶意爬虫。',
    url: 'https://cloud.tencent.com/product/waf'
  },
  {
    id: 'ddos-bgp', code: 'BGP', name: 'DDoS 高防', en: 'BGP 高防包 / 高防 IP', cat: 'net',
    desc: '大流量攻击清洗，含高防包与高防 IP。',
    url: 'https://cloud.tencent.com/product/ddos-pro',
    links: [
      { name: '高防包', url: 'https://cloud.tencent.com/product/ddos-pro' },
      { name: '高防 IP', url: 'https://cloud.tencent.com/product/ddos-advanced' }
    ]
  },
  {
    id: 'dns', code: 'DNS', name: '云解析', en: 'DNSPod', cat: 'net',
    desc: '稳定、低延迟的域名解析服务。',
    url: 'https://cloud.tencent.com/product/cns'
  },
  {
    id: 'ssl', code: 'SSL', name: 'SSL 证书', en: 'SSL Certificate', cat: 'net',
    desc: '为网站启用 HTTPS，提升信任与安全。',
    url: 'https://cloud.tencent.com/product/ssl'
  },
  {
    id: 'mtp-guard', code: 'MTP', name: '手游加固', en: 'MTP', cat: 'net',
    desc: '防逆向、防篡改的手游安全加固。',
    url: 'https://cloud.tencent.com/product/mtp'
  },
  {
    id: 'mtp-anti', code: 'MTP-A', name: '手游反外挂', en: 'MTP Anti-Cheat', cat: 'net',
    desc: '实时检测与拦截手游外挂。',
    url: 'https://cloud.tencent.com/product/mtp'
  },
  {
    id: 'app-guard', code: 'MS', name: '应用加固', en: 'Mobile Security', cat: 'net',
    desc: '企业级 App 加固与风险防护。',
    url: 'https://cloud.tencent.com/product/ms'
  },
  {
    id: 'vpn', code: 'VPN', name: 'VPN 网关', en: 'VPN Gateway', cat: 'net',
    desc: '打通本地 IDC 与云上 VPC。',
    url: 'https://cloud.tencent.com/product/vpn'
  },
  {
    id: 'traffic', code: 'TP', name: '共享流量包', en: 'Traffic Package', cat: 'net',
    desc: '全时 / 闲时流量包，降低公网出流量成本。',
    url: 'https://cloud.tencent.com/product/tp'
  },
  {
    id: 'clb', code: 'CLB', name: '负载均衡', en: 'Cloud Load Balancer', cat: 'net',
    desc: '流量分发与高可用，支持物理独占型实例。',
    url: 'https://cloud.tencent.com/product/clb'
  },
  {
    id: 'ddos', code: 'DDoS', name: 'DDoS 防护', en: 'DDoS Protection', cat: 'net',
    desc: '基础与高级 DDoS 防护能力。',
    url: 'https://cloud.tencent.com/product/ddos'
  },
  {
    id: 'cwp', code: 'CWP', name: '主机安全', en: 'Cloud Workload Protection', cat: 'net',
    desc: '木马查杀、入侵检测与基线管理。',
    url: 'https://cloud.tencent.com/product/cwp'
  },
  {
    id: 'traffic-lite', code: 'TP-L', name: '轻量优选流量包', en: 'Lighthouse Traffic', cat: 'net',
    desc: '轻量服务器的流量补充包。',
    url: 'https://cloud.tencent.com/document/product/1207/104332'
  },

  /* 音视频与通信 */
  {
    id: 'live', code: 'CSS', name: '云直播', en: 'Cloud Streaming Services', cat: 'media',
    desc: '直播推流、转码、连麦与全球分发。',
    url: 'https://cloud.tencent.com/product/css'
  },
  {
    id: 'vod', code: 'VOD', name: '云点播', en: 'Video on Demand', cat: 'media',
    desc: '音视频上传、转码、存储与播放。',
    url: 'https://cloud.tencent.com/product/vod'
  },
  {
    id: 'trtc', code: 'TRTC', name: '实时音视频', en: 'TRTC', cat: 'media',
    desc: '低延迟音视频通话与互动课堂。',
    url: 'https://cloud.tencent.com/product/trtc'
  },
  {
    id: 'im', code: 'IM', name: '即时通信', en: 'Instant Messaging', cat: 'media',
    desc: '单聊、群聊、消息推送与关系链。',
    url: 'https://cloud.tencent.com/product/im'
  },

  /* 开发与效率 */
  {
    id: 'ckafka', code: 'CK', name: '消息队列 Kafka', en: 'CKafka', cat: 'dev',
    desc: '高吞吐、可扩展的分布式消息队列。',
    url: 'https://cloud.tencent.com/product/ckafka'
  },
  {
    id: 'cloudbase', code: 'TCB', name: '云开发 CloudBase', en: 'CloudBase', cat: 'dev',
    desc: 'Serverless 后端、数据库与静态托管。', hot: true,
    url: 'https://cloud.tencent.com/product/tcb'
  },
  {
    id: 'iot', code: 'IoT', name: '物联网开发平台', en: 'IoT Explorer', cat: 'dev',
    desc: '设备接入、管理与数据流转。',
    url: 'https://cloud.tencent.com/product/iotexplorer'
  },
  {
    id: 'tpns', code: 'TPNS', name: '移动推送', en: 'TPNS', cat: 'dev',
    desc: 'App 消息推送与用户触达。',
    url: 'https://cloud.tencent.com/product/tpns'
  },
  {
    id: 'workbuddy', code: 'WB', name: '代码助手 WorkBuddy', en: 'WorkBuddy', cat: 'dev',
    desc: 'AI 编程助手，旗舰版与专享版。',
    url: 'https://cloud.tencent.com/act/pro/workbuddy'
  },

  /* AI 与数据 */
  {
    id: 'asr', code: 'ASR', name: '语音识别', en: 'Automatic Speech Recognition', cat: 'ai',
    desc: '录音、实时与一句话识别。',
    url: 'https://cloud.tencent.com/product/asr'
  },
  {
    id: 'tts', code: 'TTS', name: '语音合成', en: 'Text to Speech', cat: 'ai',
    desc: '标准语音合成与基础音色。',
    url: 'https://cloud.tencent.com/product/tts'
  },
  {
    id: 'nlp', code: 'NLP', name: '自然语言处理', en: 'NLP', cat: 'ai',
    desc: '分词、情感分析与文本分类。',
    url: 'https://cloud.tencent.com/product/nlp'
  },
  {
    id: 'ocr', code: 'OCR', name: '文字识别', en: 'OCR', cat: 'ai',
    desc: '通用、卡证、票据与文档识别。',
    url: 'https://cloud.tencent.com/product/ocr'
  },
  {
    id: 'faceid', code: 'FACE', name: '慧眼人脸核身', en: 'FaceID', cat: 'ai',
    desc: '实名核身、活体检测与意愿核身。',
    url: 'https://cloud.tencent.com/product/faceid'
  },
  {
    id: 'facefusion', code: 'FUS', name: '人脸融合', en: 'Face Fusion', cat: 'ai',
    desc: '图片人脸融合与创意玩法。',
    url: 'https://cloud.tencent.com/product/facefusion'
  },
  {
    id: 'fr', code: 'FR', name: '人脸识别', en: 'Face Recognition', cat: 'ai',
    desc: '检测、比对、验证与五官定位。',
    url: 'https://cloud.tencent.com/product/facerecognition'
  },
  {
    id: 'fmu', code: 'FMU', name: '人脸试妆', en: 'Face Makeup', cat: 'ai',
    desc: '美颜、试唇色等虚拟试妆。',
    url: 'https://cloud.tencent.com/product/fmu'
  },
  {
    id: 'ft', code: 'FT', name: '人像变换', en: 'Face Transformation', cat: 'ai',
    desc: '年龄、性别、动漫化与人像渐变。',
    url: 'https://cloud.tencent.com/product/ft'
  },
  {
    id: 'aiart', code: 'AI', name: 'AI 绘画', en: 'AI Art', cat: 'ai',
    desc: '文生图、图生图与图像创作平台。', hot: true,
    url: 'https://cloud.tencent.com/product/aiart'
  },
  {
    id: 'ivh', code: 'IVH', name: '智能数智人', en: 'Virtual Human', cat: 'ai',
    desc: '数字人形象与视频生成。',
    url: 'https://cloud.tencent.com/product/ivh'
  },
  {
    id: 'adp', code: 'ADP', name: '智能体开发平台', en: 'Agent Development Platform', cat: 'ai',
    desc: '企业级智能体构建与编排。',
    url: 'https://cloud.tencent.com/act/pro/adp-pu-activity?from=30276'
  },
  {
    id: 'tcv', code: 'TCV', name: '腾讯云图', en: 'Cloud Visualization', cat: 'ai',
    desc: '大屏与数据可视化搭建。',
    url: 'https://cloud.tencent.com/product/tcv'
  },

  /* 企业应用 */
  {
    id: 'wecom', code: 'WX', name: '企微营销 SaaS', en: 'WeCom Marketing', cat: 'biz',
    desc: '企业微信获客与私域运营。',
    url: 'https://market.cloud.tencent.com/products/26008'
  },
  {
    id: 'pharmacy', code: 'RX', name: '新零售药店小程序', en: 'Retail Mini Program', cat: 'biz',
    desc: '药店线上线下一体化小程序。',
    url: 'https://market.cloud.tencent.com/products/29967'
  },
  {
    id: 'website', code: 'WEB', name: '网站建设', en: 'Website Building', cat: 'biz',
    desc: '企业官网与电商网站搭建。',
    url: 'https://cloud.tencent.com/act/pro/imageweb?from=cloudsearch'
  }
];
