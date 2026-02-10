export type AccountStatus = 'active' | 'archived';
export type AccountType = '입출금' | '예금' | '신용카드' | '투자' | '대출';
export type TxStatus = 'posted' | 'pending';
export type TxRisk = 'ok' | 'flag';

export type Institution = {
  name: string;
  brand: string;
};

export type Account = {
  id: string;
  status: AccountStatus;
  institution: Institution;
  type: AccountType;
  name: string;
  currency: 'KRW';
  balance: number;
  available: number;
  limit: number | null;
  apr: number;
  tags: string[];
  last4: string;
  updatedAt: string;
  trend: number[];
};

export type Category = {
  id: string;
  name: string;
  hue: string;
};

export type Transaction = {
  id: string;
  accountId: string;
  accountName: string;
  institution: string;
  occurredAt: string;
  merchant: string;
  categoryId?: string;
  categoryName?: string;
  amount: number;
  currency: 'KRW';
  status: TxStatus;
  risk: TxRisk;
  memo: string;
  tags: string[];
};

export type Scheduled = {
  id: string;
  title: string;
  day: number;
  amount: number;
  accountId: string;
  nextInDays: number;
};

export type Alert = {
  id: string;
  title: string;
  body: string;
  severity: 'low' | 'med' | 'high';
};

export type DashboardData = {
  accounts: Account[];
  categories: Category[];
  tx: Transaction[];
  scheduled: Scheduled[];
  alerts: Alert[];
  meta: {
    lastSync: string;
  };
};

function seededRand(seed: number) {
  let t = seed >>> 0;
  return () => {
    t ^= t << 13;
    t ^= t >>> 17;
    t ^= t << 5;
    return ((t >>> 0) % 1_000_000) / 1_000_000;
  };
}

function makeTrend(rnd: () => number, base: number, slope: number, wobble: number, n: number) {
  const out: number[] = [];
  for (let i = 0; i < n; i++) {
    const v = base + i * slope + Math.round((rnd() - 0.45) * wobble);
    out.push(v);
  }
  return out;
}

function pick<T>(rnd: () => number, arr: T[]): T {
  return arr[Math.floor(rnd() * arr.length)];
}

function pickSome(rnd: () => number, arr: string[], maxN: number) {
  const n = Math.floor(rnd() * (maxN + 1));
  const out: string[] = [];
  for (let i = 0; i < n; i++) out.push(arr[Math.floor(rnd() * arr.length)]);
  return Array.from(new Set(out));
}

function daysAgoISO(rnd: () => number, maxDaysBack: number) {
  const dayBack = Math.floor(Math.pow(rnd(), 1.9) * maxDaysBack); // recent skew
  const at = new Date();
  at.setDate(at.getDate() - dayBack);
  at.setHours(Math.floor(rnd() * 24), Math.floor(rnd() * 60), 0, 0);
  return at.toISOString();
}

export function createDashboardMock(): DashboardData {
  const rnd = seededRand(0xC0FFEE);

  const institutions: Institution[] = [
    { name: 'Toss Bank', brand: 'T' },
    { name: 'KakaoBank', brand: 'K' },
    { name: 'Shinhan', brand: 'S' },
    { name: 'KB', brand: 'B' },
  ];

  const accounts: Account[] = [
    {
      id: 'acc-checking-01',
      status: 'active',
      institution: institutions[0],
      type: '입출금',
      name: '생활비 통장',
      currency: 'KRW',
      balance: 4_382_140,
      available: 4_382_140,
      limit: null,
      apr: 0.1,
      tags: ['daily', 'salary'],
      last4: '2713',
      updatedAt: new Date().toISOString(),
      trend: makeTrend(rnd, 3_500_000, 18_000, 120_000, 45),
    },
    {
      id: 'acc-savings-01',
      status: 'active',
      institution: institutions[1],
      type: '예금',
      name: '비상금',
      currency: 'KRW',
      balance: 12_000_000,
      available: 12_000_000,
      limit: null,
      apr: 2.7,
      tags: ['safety'],
      last4: '0049',
      updatedAt: new Date(Date.now() - 86400 * 1000).toISOString(),
      trend: makeTrend(rnd, 11_900_000, 2_500, 18_000, 45),
    },
    {
      id: 'acc-card-01',
      status: 'active',
      institution: institutions[2],
      type: '신용카드',
      name: '메인 카드',
      currency: 'KRW',
      balance: -1_248_900,
      available: 0,
      limit: 6_000_000,
      apr: 17.9,
      tags: ['points', 'auto-pay'],
      last4: '9912',
      updatedAt: new Date().toISOString(),
      trend: makeTrend(rnd, -650_000, -22_000, 110_000, 45),
    },
    {
      id: 'acc-invest-01',
      status: 'active',
      institution: institutions[0],
      type: '투자',
      name: '장기 포트폴리오',
      currency: 'KRW',
      balance: 34_280_000,
      available: 34_280_000,
      limit: null,
      apr: 0,
      tags: ['etf', 'long'],
      last4: '1802',
      updatedAt: new Date(Date.now() - 2 * 86400 * 1000).toISOString(),
      trend: makeTrend(rnd, 33_800_000, 12_000, 220_000, 45),
    },
    {
      id: 'acc-loan-01',
      status: 'active',
      institution: institutions[3],
      type: '대출',
      name: '전세자금',
      currency: 'KRW',
      balance: -86_000_000,
      available: -86_000_000,
      limit: null,
      apr: 3.85,
      tags: ['fixed'],
      last4: '7331',
      updatedAt: new Date(Date.now() - 4 * 86400 * 1000).toISOString(),
      trend: makeTrend(rnd, -86_400_000, 12_000, 45_000, 45),
    },
    {
      id: 'acc-arch-01',
      status: 'archived',
      institution: institutions[2],
      type: '입출금',
      name: '구 통장(정리됨)',
      currency: 'KRW',
      balance: 0,
      available: 0,
      limit: null,
      apr: 0,
      tags: ['archived'],
      last4: '1130',
      updatedAt: new Date(Date.now() - 180 * 86400 * 1000).toISOString(),
      trend: Array.from({ length: 45 }, () => 0),
    },
  ];

  const categories: Category[] = [
    { id: 'food', name: '식비', hue: 'var(--b)' },
    { id: 'mobility', name: '교통', hue: 'var(--c)' },
    { id: 'shopping', name: '쇼핑', hue: 'var(--d)' },
    { id: 'living', name: '생활', hue: 'var(--a)' },
    { id: 'bills', name: '고정비', hue: 'rgba(255,255,255,0.60)' },
    { id: 'income', name: '수입', hue: 'var(--a)' },
    { id: 'transfer', name: '이체', hue: 'rgba(255,255,255,0.60)' },
    { id: 'invest', name: '투자', hue: 'var(--c)' },
  ];

  const merchants: Record<string, string[]> = {
    food: ['스타벅스', '김밥천국', 'BHC', '배달의민족', '이마트24', '버거킹', '샐러디'],
    mobility: ['카카오T', '지하철', '따릉이', '주차장', 'GS칼텍스', '고속버스', 'KTX'],
    shopping: ['쿠팡', '무신사', '올리브영', '다이소', '마켓컬리', '애플', '이케아'],
    living: ['네이버페이', '당근마켓', '병원', '약국', '미용실', '우체국', '교보문고'],
    bills: ['SKT', '넷플릭스', '전기요금', '가스요금', '관리비', '보험료', '월세', '대출이자'],
    income: ['급여', '보너스', '환급', '배당금'],
    transfer: ['계좌이체', '자동이체', '정산'],
    invest: ['ETF 매수', '적립식', '배당 재투자'],
  };

  const memos = ['영수증 분실', '업무 경비', '친구 정산', '기념일', '정기 구독', '세일', '이번 달만', '', '', ''];
  const tagPool = ['tax', 'work', 'family', 'health', 'subscription', 'travel', 'one-off', 'review', 'budget'];

  const activeAccounts = accounts.filter((a) => a.status === 'active');
  const tx: Transaction[] = [];

  const totalTx = 140;
  for (let i = 0; i < totalTx; i++) {
    const acc = pick(rnd, activeAccounts);

    let cat = pick(rnd, categories);
    if (acc.type === '신용카드') cat = pick(rnd, categories.filter((c) => !['income', 'invest'].includes(c.id)));
    if (acc.type === '대출') cat = categories.find((c) => c.id === 'bills')!;
    if (acc.type === '투자') cat = pick(rnd, categories.filter((c) => ['invest', 'transfer', 'income'].includes(c.id)));

    const isIncome = cat.id === 'income';
    const isTransfer = cat.id === 'transfer';
    const isInvest = cat.id === 'invest';

    let amount = Math.round(rnd() * 170_000 + 3_200);
    if (cat.id === 'bills') amount = Math.round(rnd() * 300_000 + 19_000);
    if (cat.id === 'shopping') amount = Math.round(rnd() * 320_000 + 8_000);
    if (cat.id === 'invest') amount = Math.round(rnd() * 1_200_000 + 50_000);
    if (isIncome) amount = Math.round((rnd() * 260_000 + 1_800_000) / 10) * 10;

    const dir = isIncome ? 1 : isInvest ? -1 : isTransfer ? (rnd() > 0.5 ? -1 : 1) : -1;
    const pending = rnd() < 0.14;
    const risk = (!isIncome && !isTransfer && rnd() < 0.08) || (cat.id === 'shopping' && rnd() < 0.12);

    const merchant = pick(rnd, merchants[cat.id] || merchants.living);
    const memo = pick(rnd, memos);
    const tags = pickSome(rnd, tagPool, 2);

    const uncat = rnd() < 0.05;
    const categoryId = uncat ? undefined : cat.id;
    const categoryName = uncat ? undefined : cat.name;

    tx.push({
      id: `tx-${String(i + 1).padStart(3, '0')}`,
      accountId: acc.id,
      accountName: acc.name,
      institution: acc.institution.name,
      occurredAt: daysAgoISO(rnd, 120),
      merchant,
      categoryId,
      categoryName,
      amount: dir * amount,
      currency: 'KRW',
      status: pending ? 'pending' : 'posted',
      risk: risk ? 'flag' : 'ok',
      memo,
      tags,
    });
  }

  const scheduled: Scheduled[] = [
    { id: 'sch-01', title: '월세', day: 25, amount: -850_000, accountId: 'acc-checking-01', nextInDays: 15 },
    { id: 'sch-02', title: '보험료', day: 8, amount: -98_000, accountId: 'acc-checking-01', nextInDays: 2 },
    { id: 'sch-03', title: '카드 결제', day: 12, amount: -1_248_900, accountId: 'acc-checking-01', nextInDays: 6 },
    { id: 'sch-04', title: '대출 이자', day: 28, amount: -278_000, accountId: 'acc-checking-01', nextInDays: 18 },
    { id: 'sch-05', title: '넷플릭스', day: 3, amount: -17_000, accountId: 'acc-checking-01', nextInDays: 24 },
    { id: 'sch-06', title: '전기요금', day: 16, amount: -62_000, accountId: 'acc-checking-01', nextInDays: 10 },
    { id: 'sch-07', title: '관리비', day: 5, amount: -210_000, accountId: 'acc-checking-01', nextInDays: 29 },
    { id: 'sch-08', title: '통신비', day: 20, amount: -69_000, accountId: 'acc-checking-01', nextInDays: 14 },
    { id: 'sch-09', title: '적립식 ETF', day: 7, amount: -300_000, accountId: 'acc-invest-01', nextInDays: 1 },
    { id: 'sch-10', title: '여행 적금', day: 1, amount: -200_000, accountId: 'acc-savings-01', nextInDays: 26 },
    { id: 'sch-11', title: '구독 묶음', day: 11, amount: -29_000, accountId: 'acc-checking-01', nextInDays: 5 },
    { id: 'sch-12', title: '자동 정산', day: 22, amount: -120_000, accountId: 'acc-checking-01', nextInDays: 16 },
  ];

  const alerts: Alert[] = [
    { id: 'al-01', title: '대출 이자율 변동 가능', body: '다음 달부터 변동금리 구간에 진입합니다. 상환 계획을 확인하세요.', severity: 'high' },
    { id: 'al-02', title: '미분류 거래 7건', body: '자동 분류가 애매한 거래가 있어요. 검토하면 정확도가 올라갑니다.', severity: 'med' },
    { id: 'al-03', title: '예산 초과: 쇼핑', body: '이번 달 쇼핑 지출이 목표 대비 128%입니다.', severity: 'med' },
    { id: 'al-04', title: '카드 결제일 D-6', body: '자동이체 계좌 잔액을 확인하세요.', severity: 'low' },
    { id: 'al-05', title: '의심 결제 탐지', body: '최근 7일 내 리스크 플래그 거래가 2건 있습니다.', severity: 'high' },
  ];

  return {
    accounts,
    categories,
    tx,
    scheduled,
    alerts,
    meta: { lastSync: new Date().toISOString() },
  };
}

