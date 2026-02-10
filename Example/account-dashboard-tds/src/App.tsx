import { useMemo, useState } from 'react';
import {
  Badge,
  Border,
  BottomSheet,
  Button,
  List,
  ListHeader,
  ListRow,
  Paragraph,
  ProgressBar,
  SegmentedControl,
  Spacing,
  TextField,
  Top,
  useBottomSheet,
  useWebToast,
} from '@toss/tds-mobile';
import type { Account, Transaction } from './mock/data';
import { createDashboardMock } from './mock/data';

const fmt = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 0 });
function krw(n: number) {
  const sign = n < 0 ? '-' : '';
  return `${sign}₩${fmt.format(Math.abs(Math.round(n)))}`;
}

type AccountStatusFilter = 'all' | 'active' | 'archived';
type RangeDays = 7 | 30 | 90;

function withinDays(iso: string, days: number) {
  const at = new Date(iso).getTime();
  return Date.now() - at <= days * 86400 * 1000;
}

function toRangeDays(v: string): RangeDays {
  return v === '7' ? 7 : v === '90' ? 90 : 30;
}

function App() {
  const data = useMemo(() => createDashboardMock(), []);
  const { openToast } = useWebToast();
  const bottomSheet = useBottomSheet();

  const [accountStatus, setAccountStatus] = useState<AccountStatusFilter>('all');
  const [selectedAccountId, setSelectedAccountId] = useState<string>(() => data.accounts.find((a) => a.status === 'active')?.id ?? data.accounts[0]!.id);
  const [rangeDays, setRangeDays] = useState<RangeDays>(30);
  const [q, setQ] = useState('');

  const visibleAccounts = useMemo(() => {
    return data.accounts.filter((a) => {
      if (accountStatus === 'all') return true;
      return a.status === accountStatus;
    });
  }, [data.accounts, accountStatus]);

  const selectedAccount = useMemo<Account>(() => {
    return data.accounts.find((a) => a.id === selectedAccountId) ?? data.accounts[0]!;
  }, [data.accounts, selectedAccountId]);

  const txBase = useMemo(() => {
    return data.tx
      .filter((t) => withinDays(t.occurredAt, rangeDays))
      .filter((t) => t.accountId === selectedAccount.id);
  }, [data.tx, rangeDays, selectedAccount.id]);

  const txFiltered = useMemo(() => {
    const qq = q.trim().toLowerCase();
    const byQ = qq
      ? txBase.filter((t) => `${t.merchant} ${t.memo} ${t.tags.join(' ')} ${t.categoryName ?? ''}`.toLowerCase().includes(qq))
      : txBase;
    return byQ.sort((a, b) => new Date(b.occurredAt).getTime() - new Date(a.occurredAt).getTime());
  }, [txBase, q]);

  const netWorth = useMemo(() => {
    return data.accounts.filter((a) => a.status === 'active').reduce((s, a) => s + a.balance, 0);
  }, [data.accounts]);

  const monthNet = useMemo(() => {
    return data.tx.filter((t) => withinDays(t.occurredAt, 30)).reduce((s, t) => s + t.amount, 0);
  }, [data.tx]);

  const uncatCount = useMemo(() => data.tx.filter((t) => !t.categoryId).length, [data.tx]);
  const riskCount = useMemo(() => data.tx.filter((t) => t.risk === 'flag' && withinDays(t.occurredAt, 30)).length, [data.tx]);

  const accuracy = useMemo(() => {
    // mock: higher when there are fewer uncategorized and fewer risk flags
    const v = 0.18 + 0.64 * (1 - Math.min(1, (uncatCount + riskCount) / 40));
    return Math.max(0.12, Math.min(0.92, v));
  }, [uncatCount, riskCount]);

  function openTxSheet(t: Transaction) {
    bottomSheet.open({
      header: <BottomSheet.Header>{t.merchant}</BottomSheet.Header>,
      headerDescription: (
        <BottomSheet.HeaderDescription>
          {krw(t.amount)} · {t.categoryName ?? '미분류'} · {t.status === 'pending' ? '보류' : '확정'}
          {t.risk === 'flag' ? ' · 리스크' : ''}
          <br />
          {new Date(t.occurredAt).toLocaleString('ko-KR', { hour12: false })}
        </BottomSheet.HeaderDescription>
      ),
      children: (
        <>
          <List>
            <ListRow
              border="none"
              contents={<Paragraph typography="t6">계좌</Paragraph>}
              right={<Paragraph typography="t6">{t.institution} · {t.accountName}</Paragraph>}
            />
            <ListRow
              border="none"
              contents={<Paragraph typography="t6">메모</Paragraph>}
              right={<Paragraph typography="t6">{t.memo || '-'}</Paragraph>}
            />
            <ListRow
              border="none"
              contents={<Paragraph typography="t6">태그</Paragraph>}
              right={<Paragraph typography="t6">{t.tags.length ? t.tags.map((x) => `#${x}`).join(' ') : '-'}</Paragraph>}
            />
          </List>
          <Spacing size={16} />
          <BottomSheet.DoubleCTA
            leftButton={
              <Button variant="weak" color="dark" size="large" onClick={() => bottomSheet.close()}>
                닫기
              </Button>
            }
            rightButton={
              <Button
                variant="fill"
                color="primary"
                size="large"
                onClick={() => {
                  openToast('검토 완료', { duration: 2200, type: 'bottom' });
                  bottomSheet.close();
                }}
              >
                검토 완료
              </Button>
            }
          />
        </>
      ),
      maxHeight: '82vh',
    });
  }

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: 16 }}>
      <Top
        title={<Top.TitleParagraph size={22}>계좌 관리</Top.TitleParagraph>}
        subtitleBottom={
          <Top.SubtitleParagraph size={13}>
            <Top.SubtitleParagraph.Text color="grey700">TDS Mobile (Light, Native)</Top.SubtitleParagraph.Text>
          </Top.SubtitleParagraph>
        }
        right={
          <Button variant="weak" color="dark" size="small" onClick={() => openToast('동기화 완료', { duration: 1800, type: 'bottom' })}>
            동기화
          </Button>
        }
      />

      <Spacing size={16} />

      <ListHeader
        title={
          <ListHeader.TitleParagraph typography="t5" fontWeight="bold">
            요약
          </ListHeader.TitleParagraph>
        }
        descriptionPosition="bottom"
        description={
          <ListHeader.DescriptionParagraph typography="t7">
            활성 계좌 기준
          </ListHeader.DescriptionParagraph>
        }
      />

      <Spacing size={8} />
      <Paragraph typography="t1" fontWeight="bold">
        {krw(netWorth)}
      </Paragraph>
      <Spacing size={4} />
      <Paragraph typography="t6">
        최근 30일 순지출 {krw(monthNet)} · 미분류 {uncatCount}건 · 리스크 {riskCount}건
      </Paragraph>
      <Spacing size={8} />
      <ProgressBar progress={accuracy} size="normal" animate />

      <Spacing size={24} />
      <Border variant="height16" />
      <Spacing size={8} />

      <ListHeader
        title={
          <ListHeader.TitleParagraph typography="t5" fontWeight="bold">
            계좌
          </ListHeader.TitleParagraph>
        }
        right={
          <ListHeader.RightText typography="t7">
            {visibleAccounts.length}개
          </ListHeader.RightText>
        }
      />

      <Spacing size={8} />
      <SegmentedControl
        size="small"
        alignment="fixed"
        value={accountStatus}
        onChange={(v) => setAccountStatus(v as AccountStatusFilter)}
      >
        <SegmentedControl.Item value="all">전체</SegmentedControl.Item>
        <SegmentedControl.Item value="active">활성</SegmentedControl.Item>
        <SegmentedControl.Item value="archived">보관</SegmentedControl.Item>
      </SegmentedControl>
      <Spacing size={8} />

      <List>
        {visibleAccounts.map((a) => (
          <ListRow
            key={a.id}
            withTouchEffect
            arrowType="right"
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top={a.name}
                bottom={`${a.institution.name} · ${a.type} · APR ${a.apr}%`}
              />
            }
            right={
              <ListRow.Texts
                type="Right2RowTypeA"
                top={krw(a.balance)}
                bottom={
                  a.id === selectedAccount.id ? (
                    <Badge color="teal" variant="fill" size="xsmall">
                      선택
                    </Badge>
                  ) : (
                    ''
                  )
                }
              />
            }
            onClick={() => {
              setSelectedAccountId(a.id);
              openToast(`${a.name} 선택`, { duration: 1400, type: 'bottom' });
            }}
          />
        ))}
      </List>

      <Spacing size={24} />
      <Border variant="height16" />
      <Spacing size={8} />

      <ListHeader
        title={
          <ListHeader.TitleParagraph typography="t5" fontWeight="bold">
            거래
          </ListHeader.TitleParagraph>
        }
        descriptionPosition="bottom"
        description={
          <ListHeader.DescriptionParagraph typography="t7">
            {selectedAccount.name} · 최근 {rangeDays}일 · {txFiltered.length}건
          </ListHeader.DescriptionParagraph>
        }
      />

      <Spacing size={8} />
      <SegmentedControl
        size="small"
        alignment="fixed"
        value={String(rangeDays)}
        onChange={(v) => setRangeDays(toRangeDays(v))}
      >
        <SegmentedControl.Item value="7">7일</SegmentedControl.Item>
        <SegmentedControl.Item value="30">30일</SegmentedControl.Item>
        <SegmentedControl.Item value="90">90일</SegmentedControl.Item>
      </SegmentedControl>
      <Spacing size={8} />
      <TextField variant="line" placeholder="거래처/메모/태그 검색" value={q} onChange={(e) => setQ(e.target.value)} />
      <Spacing size={8} />

      <List>
        {txFiltered.slice(0, 30).map((t) => (
          <ListRow
            key={t.id}
            withTouchEffect
            arrowType="right"
            contents={
              <ListRow.Texts
                type="2RowTypeA"
                top={t.merchant}
                bottom={`${new Date(t.occurredAt).toLocaleString('ko-KR', { hour12: false })} · ${t.categoryName ?? '미분류'}${t.status === 'pending' ? ' · 보류' : ''}`}
              />
            }
            right={
              <ListRow.Texts
                type="Right2RowTypeA"
                top={krw(t.amount)}
                bottom={
                  t.risk === 'flag' ? (
                    <Badge color="red" variant="fill" size="xsmall">
                      FLAG
                    </Badge>
                  ) : (
                    ''
                  )
                }
              />
            }
            onClick={() => openTxSheet(t)}
          />
        ))}
      </List>
    </div>
  );
}

export default App;
