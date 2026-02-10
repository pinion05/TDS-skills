const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const fmt = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 });
const fmt2 = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 2 });

function krw(n) {
  const sign = n < 0 ? '-' : '';
  return `${sign}₩${fmt.format(Math.abs(Math.round(n)))}`;
}

function pct(n) {
  return `${fmt2.format(n)}%`;
}

function daysAgoISO(days) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function seededRand(seed) {
  let t = seed;
  return () => {
    // xorshift32
    t ^= t << 13;
    t ^= t >>> 17;
    t ^= t << 5;
    return ((t >>> 0) % 1_000_000) / 1_000_000;
  };
}

const mock =
  // Prefer external mock data if present (generated in `data.js`)
  (typeof window !== 'undefined' && window.TDS_DASH_DATA) ||
  (() => {
  const rnd = seededRand(0xC0FFEE);

  const institutions = [
    { name: 'Toss Bank', brand: 'T' },
    { name: 'KakaoBank', brand: 'K' },
    { name: 'Shinhan', brand: 'S' },
    { name: 'KB', brand: 'B' },
  ];

  const accounts = [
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
      updatedAt: daysAgoISO(0),
      trend: Array.from({ length: 30 }, (_, i) => 3_500_000 + i * 18_000 + Math.round((rnd() - 0.4) * 120_000)),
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
      updatedAt: daysAgoISO(1),
      trend: Array.from({ length: 30 }, (_, i) => 12_000_000 + i * 2_500 + Math.round((rnd() - 0.5) * 18_000)),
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
      updatedAt: daysAgoISO(0),
      trend: Array.from({ length: 30 }, (_, i) => -650_000 - i * 22_000 + Math.round((rnd() - 0.52) * 110_000)),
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
      updatedAt: daysAgoISO(2),
      trend: Array.from({ length: 30 }, (_, i) => 33_800_000 + i * 12_000 + Math.round((rnd() - 0.45) * 220_000)),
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
      updatedAt: daysAgoISO(4),
      trend: Array.from({ length: 30 }, (_, i) => -86_400_000 + i * 12_000 + Math.round((rnd() - 0.5) * 45_000)),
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
      updatedAt: daysAgoISO(180),
      trend: Array.from({ length: 30 }, () => 0),
    },
  ];

  const categories = [
    { id: 'food', name: '식비', hue: 'var(--b)' },
    { id: 'mobility', name: '교통', hue: 'var(--c)' },
    { id: 'shopping', name: '쇼핑', hue: 'var(--d)' },
    { id: 'living', name: '생활', hue: 'var(--a)' },
    { id: 'bills', name: '고정비', hue: 'rgba(236,242,255,0.60)' },
    { id: 'income', name: '수입', hue: 'var(--a)' },
    { id: 'transfer', name: '이체', hue: 'rgba(236,242,255,0.60)' },
    { id: 'invest', name: '투자', hue: 'var(--c)' },
  ];

  const merchants = {
    food: ['스타벅스', '김밥천국', 'BHC', '배달의민족', '이마트24', '버거킹', '샐러디'],
    mobility: ['카카오T', '지하철', '따릉이', '주차장', 'GS칼텍스'],
    shopping: ['쿠팡', '무신사', '올리브영', '다이소', '마켓컬리'],
    living: ['네이버페이', '당근마켓', '병원', '약국', '미용실'],
    bills: ['SKT', '넷플릭스', '전기요금', '가스요금', '관리비', '보험료'],
    income: ['급여', '보너스', '환급'],
    transfer: ['계좌이체', '자동이체'],
    invest: ['ETF 매수', '적립식', '배당'],
  };

  const memos = [
    '영수증 분실',
    '업무 경비',
    '친구 정산',
    '기념일',
    '정기 구독',
    '세일',
    '이번 달만',
    '',
    '',
  ];

  const tagPool = ['tax', 'work', 'family', 'health', 'subscription', 'travel', 'one-off', 'review'];

  function pick(arr) {
    return arr[Math.floor(rnd() * arr.length)];
  }

  function pickSome(arr, maxN) {
    const n = Math.floor(rnd() * (maxN + 1));
    const out = [];
    for (let i = 0; i < n; i++) out.push(arr[Math.floor(rnd() * arr.length)]);
    return Array.from(new Set(out));
  }

  // 90 transactions across accounts, skewed to recent 30 days.
  const tx = [];
  for (let i = 0; i < 92; i++) {
    const dayBack = Math.floor(Math.pow(rnd(), 1.9) * 120); // more recent
    const at = new Date();
    at.setDate(at.getDate() - dayBack);
    at.setHours(Math.floor(rnd() * 24), Math.floor(rnd() * 60), 0, 0);

    const acc = pick(accounts.filter((a) => a.status === 'active'));

    // Choose category; cards skew to spending.
    let cat = pick(categories);
    if (acc.type === '신용카드') {
      cat = pick(categories.filter((c) => !['income', 'invest'].includes(c.id)));
    }
    if (acc.type === '대출') {
      cat = categories.find((c) => c.id === 'bills');
    }

    const isIncome = cat.id === 'income';
    const isTransfer = cat.id === 'transfer';
    const base = isIncome ? 1_800_000 : 1;

    let amount = Math.round((rnd() * 170_000 + 3_200) * (isIncome ? 8 : 1));
    if (cat.id === 'bills') amount = Math.round(rnd() * 240_000 + 19_000);
    if (cat.id === 'shopping') amount = Math.round(rnd() * 260_000 + 8_000);
    if (cat.id === 'invest') amount = Math.round(rnd() * 600_000 + 50_000);
    if (isIncome) amount = Math.round((rnd() * 220_000 + base) / 10) * 10;

    // Direction
    const dir = isIncome ? 1 : cat.id === 'invest' ? -1 : isTransfer ? (rnd() > 0.5 ? -1 : 1) : -1;

    // Pending / risk
    const pending = rnd() < 0.14;
    const risk = (!isIncome && !isTransfer && rnd() < 0.08) || (cat.id === 'shopping' && rnd() < 0.12);

    const merchant = pick(merchants[cat.id] || merchants.living);
    const memo = pick(memos);
    const tags = pickSome(tagPool, 2);

    tx.push({
      id: `tx-${String(i + 1).padStart(3, '0')}`,
      accountId: acc.id,
      accountName: acc.name,
      institution: acc.institution.name,
      occurredAt: at.toISOString(),
      merchant,
      categoryId: cat.id,
      categoryName: cat.name,
      amount: dir * amount,
      currency: 'KRW',
      status: pending ? 'pending' : 'posted',
      risk: risk ? 'flag' : 'ok',
      memo,
      tags,
      reviewed: false,
    });
  }

  // Scheduled bills
  const scheduled = [
    { id: 'sch-01', title: '월세', day: 25, amount: -850_000, accountId: 'acc-checking-01', nextInDays: 15 },
    { id: 'sch-02', title: '보험료', day: 8, amount: -98_000, accountId: 'acc-checking-01', nextInDays: 2 },
    { id: 'sch-03', title: '카드 결제', day: 12, amount: -1_248_900, accountId: 'acc-checking-01', nextInDays: 6 },
    { id: 'sch-04', title: '대출 이자', day: 28, amount: -278_000, accountId: 'acc-checking-01', nextInDays: 18 },
  ];

  const alerts = [
    {
      id: 'al-01',
      title: '대출 이자율 변동 가능',
      body: '다음 달부터 변동금리 구간에 진입합니다. 상환 계획을 확인하세요.',
      severity: 'high',
    },
    {
      id: 'al-02',
      title: '미분류 거래 7건',
      body: '자동 분류가 애매한 거래가 있어요. 검토하면 정확도가 올라갑니다.',
      severity: 'med',
    },
    {
      id: 'al-03',
      title: '예산 초과: 쇼핑',
      body: '이번 달 쇼핑 지출이 목표 대비 128%입니다.',
      severity: 'med',
    },
  ];

  return { accounts, categories, tx, scheduled, alerts, meta: { lastSync: new Date().toISOString() } };
})();

const state = {
  statusFilter: 'all',
  selectedAccountId: mock.accounts.find((a) => a.status === 'active')?.id ?? mock.accounts[0]?.id,
  rangeDays: 30,
  q: '',
  categoryFilter: new Set(),
  reviewed: new Set(),
  openedTxId: null,
};

function withinDays(iso, days) {
  const at = new Date(iso).getTime();
  const now = Date.now();
  return now - at <= days * 86400 * 1000;
}

function toast(title, body, tone = 'info') {
  const el = document.createElement('div');
  el.className = 'toast';
  const badge = document.createElement('div');
  badge.className = 'toast__badge';
  if (tone === 'ok') badge.style.background = 'var(--a)';
  if (tone === 'warn') badge.style.background = 'var(--b)';
  if (tone === 'risk') badge.style.background = 'var(--d)';

  el.innerHTML = `
    <div class="toast__badge" aria-hidden="true"></div>
    <div>
      <div class="toast__t"></div>
      <div class="toast__s"></div>
    </div>
    <button class="iconbtn" type="button" aria-label="닫기"><span aria-hidden="true">✕</span></button>
  `;

  el.querySelector('.toast__badge').style.background = badge.style.background;
  el.querySelector('.toast__t').textContent = title;
  el.querySelector('.toast__s').textContent = body;

  const close = () => {
    el.style.animation = 'toastIn 240ms ease reverse both';
    setTimeout(() => el.remove(), 220);
  };
  el.querySelector('button').addEventListener('click', close);

  $('#toasts').append(el);
  setTimeout(close, 3400);
}

function openLayer(id) {
  const el = $(id);
  el.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLayer(el) {
  el.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function bindLayerClose(id) {
  const el = $(id);
  el.addEventListener('click', (e) => {
    const t = e.target;
    if (t && t.dataset && t.dataset.close) closeLayer(el);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && el.getAttribute('aria-hidden') === 'false') closeLayer(el);
  });
}

function computeNetWorth() {
  return mock.accounts
    .filter((a) => a.status === 'active')
    .reduce((sum, a) => sum + a.balance, 0);
}

function computeMonthlyNet() {
  // last 30 days net of income/expense across active accounts
  const items = mock.tx.filter((t) => withinDays(t.occurredAt, 30));
  return items.reduce((sum, t) => sum + t.amount, 0);
}

function computeCategorySpend(days = 30) {
  const items = mock.tx
    .filter((t) => withinDays(t.occurredAt, days))
    .filter((t) => t.amount < 0)
    .filter((t) => !['transfer', 'income', 'invest'].includes(t.categoryId));

  const agg = new Map();
  for (const t of items) {
    agg.set(t.categoryId, (agg.get(t.categoryId) || 0) + Math.abs(t.amount));
  }

  const rows = mock.categories
    .filter((c) => agg.has(c.id))
    .map((c) => ({ ...c, spend: agg.get(c.id) }))
    .sort((a, b) => b.spend - a.spend);

  return rows;
}

function renderSidebar() {
  const list = $('#accountList');
  list.innerHTML = '';

  const filtered = mock.accounts.filter((a) => {
    if (state.statusFilter === 'all') return true;
    return a.status === state.statusFilter;
  });

  $('#accountCount').textContent = String(filtered.length);
  $('#lastSync').textContent = new Date(mock.meta.lastSync).toLocaleString('ko-KR', { hour12: false });

  for (const a of filtered) {
    const el = document.createElement('div');
    el.className = 'row' + (a.id === state.selectedAccountId ? ' is-on' : '');
    el.setAttribute('role', 'listitem');

    const sub = [a.institution.name, a.type, a.status === 'archived' ? '보관됨' : `APR ${pct(a.apr)}`].filter(Boolean).join(' · ');
    const amt = krw(a.balance);

    el.innerHTML = `
      <div>
        <div class="row__name">${a.name}</div>
        <div class="row__sub">${sub}</div>
      </div>
      <div class="row__amt">${amt}</div>
    `;

    el.addEventListener('click', () => {
      state.selectedAccountId = a.id;
      state.categoryFilter.clear();
      render();
      toast('계좌 변경', `${a.name}로 전환했습니다.`, 'ok');
    });

    list.append(el);
  }

  // Alerts
  $('#alertCount').textContent = String(mock.alerts.length);
  const al = $('#alertList');
  al.innerHTML = '';
  for (const a of mock.alerts) {
    const el = document.createElement('div');
    el.className = 'alert';
    el.innerHTML = `
      <div class="alert__t">${a.title}</div>
      <div class="alert__s">${a.body}</div>
    `;
    al.append(el);
  }
}

function renderHero() {
  const net = computeNetWorth();
  $('#netWorth').textContent = krw(net);

  const monthly = computeMonthlyNet();
  $('#monthNet').textContent = krw(monthly);

  const upcoming = mock.scheduled.reduce((sum, s) => sum + Math.abs(s.amount), 0);
  $('#upcomingBills').textContent = krw(upcoming);

  const uncat = mock.tx.filter((t) => !t.categoryId).length;
  const unreviewedRisk = mock.tx.filter((t) => t.risk === 'flag' && !state.reviewed.has(t.id)).length;
  const riskScore = Math.min(99, Math.max(12, 28 + unreviewedRisk * 9 + Math.round(Math.abs(monthly) / 900_000)));
  $('#riskScore').textContent = `${riskScore}/100`;

  const selected = mock.accounts.find((a) => a.id === state.selectedAccountId) || mock.accounts[0];
  $('#selectedType').textContent = selected.type;
  $('#selectedBalance').textContent = krw(selected.balance);
  $('#selectedMeta').textContent = `${selected.institution.name} · ${selected.last4 ? '•••• ' + selected.last4 : ''} · ${new Date(selected.updatedAt).toLocaleDateString('ko-KR')}`;

  // Sparkline
  const spark = $('#balanceSpark');
  spark.innerHTML = '';
  const w = spark.clientWidth || 320;
  const h = 52;
  const values = selected.trend || [];
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = 2;
  const pts = values.map((v, i) => {
    const x = (i / Math.max(1, values.length - 1)) * (w - pad * 2) + pad;
    const y = h - ((v - min) / Math.max(1, max - min)) * (h - pad * 2) - pad;
    return [x, y];
  });
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`).join(' ');

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('width', '100%');
  svg.setAttribute('height', String(h));
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  path.setAttribute('fill', 'none');
  path.setAttribute('stroke', 'rgba(236,242,255,0.74)');
  path.setAttribute('stroke-width', '2');
  path.setAttribute('stroke-linecap', 'round');
  path.setAttribute('stroke-linejoin', 'round');

  const glow = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  glow.setAttribute('d', d);
  glow.setAttribute('fill', 'none');
  glow.setAttribute('stroke', 'rgba(75,179,255,0.42)');
  glow.setAttribute('stroke-width', '6');
  glow.setAttribute('stroke-linecap', 'round');
  glow.setAttribute('stroke-linejoin', 'round');
  glow.setAttribute('opacity', '0.75');

  svg.append(glow, path);
  spark.append(svg);

  // Category bars
  const cats = computeCategorySpend(30).slice(0, 4);
  const maxSpend = Math.max(1, ...cats.map((c) => c.spend));
  const bars = $('#categoryBars');
  bars.innerHTML = '';

  for (const c of cats) {
    const row = document.createElement('div');
    row.className = 'baritem';
    row.innerHTML = `
      <div>
        <div class="baritem__name">${c.name}</div>
        <div class="bartrack" role="button" tabindex="0" aria-label="${c.name} 필터 적용">
          <div class="barfill" style="width:${Math.round((c.spend / maxSpend) * 100)}%"></div>
        </div>
      </div>
      <div class="baritem__value">${krw(-c.spend)}</div>
    `;

    const apply = () => {
      if (state.categoryFilter.has(c.id)) state.categoryFilter.delete(c.id);
      else state.categoryFilter.add(c.id);
      renderTransactions();
      toast('필터', `${c.name} 카테고리 ${state.categoryFilter.has(c.id) ? '적용' : '해제'}`, 'info');
    };

    row.querySelector('.bartrack').addEventListener('click', apply);
    row.querySelector('.bartrack').addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') apply();
    });

    bars.append(row);
  }

  // Progress
  const total = mock.tx.filter((t) => withinDays(t.occurredAt, 60)).length;
  const reviewed = state.reviewed.size;
  const p = Math.min(96, Math.max(18, Math.round((reviewed / Math.max(1, total)) * 100) + 34));
  $('#classifyPct').textContent = `${p}%`;
  $('#classifyBar').style.width = `${p}%`;
  $('.bar').setAttribute('aria-valuenow', String(p));

  const uncatCount = mock.tx.filter((t) => !t.categoryId).length;
  $('#uncatCount').textContent = `${uncatCount}건`;

  // Scheduled
  $('#scheduleCount').textContent = `${mock.scheduled.length}건`;
  const sch = $('#scheduleList');
  sch.innerHTML = '';
  for (const s of mock.scheduled) {
    const el = document.createElement('div');
    el.className = 'sch';
    const next = `${s.nextInDays}일 후`;
    el.innerHTML = `
      <div>
        <div class="sch__t">${s.title}</div>
        <div class="sch__s">매월 ${s.day}일 · ${next}</div>
      </div>
      <div class="sch__amt">${krw(s.amount)}</div>
    `;
    sch.append(el);
  }

  // Headline copy
  const delta = monthly;
  const tone = delta < 0 ? '지출이' : '유입이';
  $('#subhead').textContent = `최근 30일 기준 ${tone} ${krw(delta)} 입니다. (검색/필터/상세 시트는 데모 동작)`;
}

function renderChips() {
  const chips = $('#chipRow');
  chips.innerHTML = '';

  const items = mock.categories
    .filter((c) => !['income', 'transfer', 'invest'].includes(c.id))
    .slice(0, 7);

  for (const c of items) {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'chip' + (state.categoryFilter.has(c.id) ? ' is-on' : '');
    el.textContent = c.name;
    el.addEventListener('click', () => {
      if (state.categoryFilter.has(c.id)) state.categoryFilter.delete(c.id);
      else state.categoryFilter.add(c.id);
      renderChips();
      renderTransactions();
    });
    chips.append(el);
  }
}

function filteredTx() {
  const selected = mock.accounts.find((a) => a.id === state.selectedAccountId);
  const base = mock.tx
    .filter((t) => withinDays(t.occurredAt, state.rangeDays))
    .filter((t) => (selected ? t.accountId === selected.id : true));

  const q = state.q.trim().toLowerCase();
  const byQ = q
    ? base.filter((t) => {
        const bag = `${t.merchant} ${t.memo} ${t.tags.join(' ')} ${t.categoryName}`.toLowerCase();
        return bag.includes(q);
      })
    : base;

  const byCat = state.categoryFilter.size
    ? byQ.filter((t) => state.categoryFilter.has(t.categoryId))
    : byQ;

  // Sort newest
  return byCat.sort((a, b) => new Date(b.occurredAt) - new Date(a.occurredAt));
}

function renderTransactions() {
  const list = $('#txList');
  list.innerHTML = '';

  const rows = filteredTx();

  const selected = mock.accounts.find((a) => a.id === state.selectedAccountId);
  const suffix = selected ? `${selected.name} · ` : '';
  const catSuffix = state.categoryFilter.size ? ` · 카테고리 ${state.categoryFilter.size}개` : '';
  const qSuffix = state.q.trim() ? ` · 검색 “${state.q.trim()}”` : '';
  $('#txHint').textContent = `${suffix}최근 ${state.rangeDays}일${catSuffix}${qSuffix}`;

  $('#emptyState').hidden = rows.length !== 0;

  for (const t of rows.slice(0, 60)) {
    const el = document.createElement('div');
    el.className = 'tx__row';
    el.setAttribute('role', 'row');

    const dt = new Date(t.occurredAt);
    const left = `${t.merchant}`;
    const sub = `${dt.toLocaleDateString('ko-KR')} ${dt.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}`;

    const cat = t.categoryName || '미분류';
    const status = t.status === 'pending' ? '보류' : '확정';

    const dotClass = t.risk === 'flag' ? 'dot--risk' : t.status === 'pending' ? 'dot--hold' : 'dot--ok';

    const amt = krw(t.amount);

    el.innerHTML = `
      <div class="tx__cell">
        <div style="font-weight:800;">${left}</div>
        <div class="muted" style="font-size:12px; margin-top:2px;">${sub}</div>
      </div>
      <div class="tx__cell"><span class="pill pill--ghost">${cat}</span></div>
      <div class="tx__cell">
        <span class="status"><span class="dot ${dotClass}" aria-hidden="true"></span>${status}${t.risk === 'flag' ? ' · 리스크' : ''}</span>
      </div>
      <div class="tx__cell tx__cell--num">${amt}</div>
    `;

    el.addEventListener('click', () => openTxSheet(t.id));
    list.append(el);
  }
}

function openTxSheet(txId) {
  const t = mock.tx.find((x) => x.id === txId);
  if (!t) return;

  state.openedTxId = txId;

  $('#sheetTitle').textContent = t.merchant;
  $('#sheetAmount').textContent = krw(t.amount);
  $('#sheetDate').textContent = new Date(t.occurredAt).toLocaleString('ko-KR', { hour12: false });
  $('#sheetAccount').textContent = `${t.institution} · ${t.accountName}`;
  $('#sheetCategory').textContent = t.categoryName || '미분류';
  $('#sheetMemo').textContent = t.memo || '-';
  $('#sheetTags').textContent = t.tags.length ? t.tags.map((x) => `#${x}`).join(' ') : '-';

  openLayer('#txSheet');
}

function bindTopAndFilters() {
  // Segmented
  $$('.seg__item').forEach((b) => {
    b.addEventListener('click', () => {
      state.statusFilter = b.dataset.status;
      $$('.seg__item').forEach((x) => {
        x.classList.toggle('is-on', x === b);
        x.setAttribute('aria-selected', x === b ? 'true' : 'false');
      });
      renderSidebar();
    });
  });

  // Search
  $('#q').addEventListener('input', (e) => {
    state.q = e.target.value;
    renderTransactions();
  });
  $('#clearQ').addEventListener('click', () => {
    state.q = '';
    $('#q').value = '';
    renderTransactions();
    toast('검색', '검색어를 지웠습니다.', 'ok');
  });

  // Range
  $('#range').addEventListener('change', (e) => {
    state.rangeDays = Number(e.target.value);
    renderTransactions();
  });

  // Buttons
  $('#btnTransfer').addEventListener('click', () => openLayer('#transferModal'));
  $('#btnSync').addEventListener('click', () => {
    mock.meta.lastSync = new Date().toISOString();
    $('#lastSync').textContent = new Date(mock.meta.lastSync).toLocaleString('ko-KR', { hour12: false });
    toast('동기화', '모든 계좌를 동기화했습니다. (데모)', 'ok');
  });
  $('#btnExport').addEventListener('click', () => exportCSV());

  // Transfer form
  const form = $('#transferForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const from = $('#fromAcc').value;
    const to = $('#toAcc').value;
    const amt = Number($('#amount').value || 0);
    const note = $('#note').value.trim();

    if (!from || !to || from === to || !Number.isFinite(amt) || amt <= 0) {
      toast('이체 실패', '입력값을 확인하세요. (출금/입금 계좌는 달라야 함)', 'warn');
      return;
    }

    const fromAcc = mock.accounts.find((a) => a.id === from);
    const toAcc = mock.accounts.find((a) => a.id === to);

    if (!fromAcc || !toAcc) return;

    fromAcc.balance -= amt;
    toAcc.balance += amt;

    const now = new Date().toISOString();
    mock.tx.push({
      id: `tx-${String(mock.tx.length + 1).padStart(3, '0')}`,
      accountId: fromAcc.id,
      accountName: fromAcc.name,
      institution: fromAcc.institution.name,
      occurredAt: now,
      merchant: '계좌이체',
      categoryId: 'transfer',
      categoryName: '이체',
      amount: -amt,
      currency: 'KRW',
      status: 'posted',
      risk: 'ok',
      memo: note,
      tags: note ? ['review'] : [],
      reviewed: true,
    });
    mock.tx.push({
      id: `tx-${String(mock.tx.length + 1).padStart(3, '0')}`,
      accountId: toAcc.id,
      accountName: toAcc.name,
      institution: toAcc.institution.name,
      occurredAt: now,
      merchant: '계좌이체',
      categoryId: 'transfer',
      categoryName: '이체',
      amount: +amt,
      currency: 'KRW',
      status: 'posted',
      risk: 'ok',
      memo: note,
      tags: note ? ['review'] : [],
      reviewed: true,
    });

    closeLayer($('#transferModal'));
    form.reset();

    toast('이체 완료', `${fromAcc.name} → ${toAcc.name} ${krw(amt)}`, 'ok');

    render();
  });

  // Populate selects
  const opts = mock.accounts.filter((a) => a.status === 'active' && a.type !== '대출');
  for (const sel of ['#fromAcc', '#toAcc']) {
    const el = $(sel);
    el.innerHTML = '';
    for (const a of opts) {
      const o = document.createElement('option');
      o.value = a.id;
      o.textContent = `${a.name} (${a.type})`;
      el.append(o);
    }
  }

  // Sheet actions
  $('#btnMarkReviewed').addEventListener('click', () => {
    if (!state.openedTxId) return;
    state.reviewed.add(state.openedTxId);
    toast('검토 완료', `${state.openedTxId}를 검토 처리했습니다.`, 'ok');
    renderHero();
  });
  $('#btnRecat').addEventListener('click', () => {
    toast('카테고리 변경', '목업에서는 실제 변경 대신 토스트만 보여줘요.', 'info');
  });
}

function exportCSV() {
  const rows = filteredTx();
  const header = ['id', 'occurredAt', 'merchant', 'category', 'status', 'amount', 'memo', 'tags'];
  const lines = [header.join(',')];
  for (const t of rows) {
    const line = [
      t.id,
      t.occurredAt,
      JSON.stringify(t.merchant),
      JSON.stringify(t.categoryName),
      t.status,
      t.amount,
      JSON.stringify(t.memo || ''),
      JSON.stringify((t.tags || []).join(' ')),
    ].join(',');
    lines.push(line);
  }

  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `transactions_${state.selectedAccountId}_${state.rangeDays}d.csv`;
  document.body.append(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  toast('내보내기', 'CSV 파일을 생성했습니다.', 'ok');
}

function render() {
  renderSidebar();
  renderChips();
  renderHero();
  renderTransactions();
}

function init() {
  bindLayerClose('#txSheet');
  bindLayerClose('#transferModal');
  bindTopAndFilters();

  // Default range
  $('#range').value = String(state.rangeDays);

  render();
  toast('목업 로드', '검색/필터/상세/이체는 데모 동작입니다.', 'info');
}

init();
