import type {
  ActivityTypeMeta,
  GalleryImage,
  SpaceFeature,
  StatItem,
  PartnerLogo,
} from '../types';

// ---------------------------------------------------------------------------
// Activity types
// ---------------------------------------------------------------------------
export const ACTIVITY_TYPES: ActivityTypeMeta[] = [
  { id: 'salon',    label: '沙龙',     description: '20–80 人的思想碰撞场' },
  { id: 'share',    label: '分享会',   description: '干货、提问、深度对谈' },
  { id: 'workshop', label: 'Workshop', description: '动手、动脑、动笔' },
  { id: 'business', label: '企业交流', description: '正式但不失温度' },
  { id: 'other',    label: '其他',     description: '你的活动，我们倾听' },
];

// ---------------------------------------------------------------------------
// Occupied dates — Disabled on the date picker. Mock data only.
// ---------------------------------------------------------------------------
export const OCCUPIED_DATES: string[] = [
  '2026-08-29',
  '2026-09-02',
  '2026-09-05',
  '2026-09-08',
  '2026-09-12',
  '2026-09-15',
  '2026-09-20',
  '2026-09-25',
];

// ---------------------------------------------------------------------------
// Gallery — Unsplash placeholder images
// ---------------------------------------------------------------------------
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'g-1',
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80',
    alt: 'GeekWinWin 1903 开放工位区',
    caption: '开放工位 · 12 席',
    ratio: 'wide',
  },
  {
    id: 'g-2',
    src: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1200&q=80',
    alt: '大屏路演区',
    caption: '大屏路演 · 80 人',
    ratio: 'square',
  },
  {
    id: 'g-3',
    src: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80',
    alt: '沙龙讨论区',
    caption: '沙龙讨论 · 围合沙发',
    ratio: 'tall',
  },
  {
    id: 'g-4',
    src: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=80',
    alt: '会议室',
    caption: '中会议室 · 12 人',
    ratio: 'square',
  },
  {
    id: 'g-5',
    src: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
    alt: '咖啡角',
    caption: '咖啡角 · 自助',
    ratio: 'wide',
  },
  {
    id: 'g-6',
    src: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1200&q=80',
    alt: 'Workshop 现场',
    caption: 'Workshop · 动手做',
    ratio: 'tall',
  },
  {
    id: 'g-7',
    src: 'https://images.unsplash.com/photo-1571624436279-b272aff752b5?auto=format&fit=crop&w=1200&q=80',
    alt: '白板讨论',
    caption: '白板 · 思维可视化',
    ratio: 'square',
  },
  {
    id: 'g-8',
    src: 'https://images.unsplash.com/photo-1431540015161-6283dd5574b0?auto=format&fit=crop&w=1200&q=80',
    alt: '露台',
    caption: '露台 · 茶歇空间',
    ratio: 'wide',
  },
];

// ---------------------------------------------------------------------------
// Features (适合做什么) — 4 cards
// ---------------------------------------------------------------------------
export const SPACE_FEATURES: SpaceFeature[] = [
  {
    icon: 'Sparkles',
    title: '行业沙龙',
    subtitle: '20–80 人',
    description: '围合沙发 + 大屏路演，让发言者可被听见、参与者愿开口。',
  },
  {
    icon: 'Wrench',
    title: '深度工作坊',
    subtitle: 'Workshop',
    description: '白板墙 + 长桌 + 充足电源，适合动手、动脑、动笔的整段时间。',
  },
  {
    icon: 'Briefcase',
    title: '企业接待',
    subtitle: '正式不失温度',
    description: '前台签到位、咖啡角茶歇、可加品牌露出物料位。',
  },
  {
    icon: 'Users',
    title: '团队活动',
    subtitle: 'Offsite · 启动会',
    description: '整层包场可拆组合，分时段使用更灵活。',
  },
];

// ---------------------------------------------------------------------------
// Stats (信任带)
// ---------------------------------------------------------------------------
export const STATS: StatItem[] = [
  { label: '累计举办', value: 120, suffix: '+' },
  { label: '接待团队', value: 80,  suffix: '+' },
  { label: '合作伙伴', value: 12 },
  { label: '入驻城市', value: 3 },
];

export const PARTNERS: PartnerLogo[] = [
  { id: 'p1', name: 'PingCAP' },
  { id: 'p2', name: 'DingTalk' },
  { id: 'p3', name: 'HarmonyOS' },
  { id: 'p4', name: 'Yuque' },
  { id: 'p5', name: 'KubeSphere' },
  { id: 'p6', name: 'Vercel CN' },
  { id: 'p7', name: 'BizReach' },
  { id: 'p8', name: 'Mindflow' },
];

// ---------------------------------------------------------------------------
// Site meta
// ---------------------------------------------------------------------------
export const SITE = {
  brand: '极客跳动',
  space: 'GeekWinWin 1903',
  full: 'GeekWinWin 1903 · 极客跳动',
  slogan: '由极客跳动运营 · GeekWinWin 1903',
  city: '深圳',
  address: '深圳市宝安区易尚创意科技大厦1903',
  contactEmail: 'hello@geekwinwin.cn',
  contactWechat: 'geekwinwin1903',
};

// ---------------------------------------------------------------------------
// Storage
// ---------------------------------------------------------------------------
export const STORAGE_KEY = 'geek1903:submissions';

export function loadSubmissions(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export function appendSubmissionId(id: string): void {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const list: string[] = raw ? JSON.parse(raw) : [];
    list.push(id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore — submission still works in memory
  }
}

export function generateBookingId(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
  const seq = String(loadSubmissions() + 1).padStart(3, '0');
  return `GEEK1903-${ymd}-${seq}`;
}
