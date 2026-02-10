# TDS Mobile SKILLS (Docs Index)

- Generated: 2026-02-10
- Source: https://tossmini-docs.toss.im/tds-mobile/
- Pages: 67 (sidebar 기준)

빠르게 찾기: 컴포넌트/유틸리티는 아래 표에서 이름으로 검색하면 됩니다.

## Quickstart

TDS Mobile 패키지를 사용하면 모바일 환경에서 다양한 UI 컴포넌트를 쉽게 적용할 수 있어요. 이 문서에서는 TDS Mobile을 프로젝트에 설치하고 사용하는 방법을 알려드려요.

```bash
npm install @toss/tds-mobile @toss/tds-mobile-ait @emotion/react@^11 react@^18 react-dom@^18
```

```tsx
import { TDSMobileAITProvider } from '@toss/tds-mobile-ait';
 
function App({ Component, pageProps }) {
  return (
    <TDSMobileAITProvider>
      <Component {...pageProps} />
    </TDSMobileAITProvider>
  );
}
```

```tsx
import { Button } from '@toss/tds-mobile';
 
const App = () => <Button>버튼</Button>;
```

## 실전 팁 (이 레포에서 확인한 내용)

아래는 문서 본문 밖에서 실제 Vite/React 웹 환경으로 돌려보며 확인한 내용들입니다.

- **웹(Vite/React)에서 Provider 이슈**
  - 순수 웹 환경에서는 `@toss/tds-mobile-ait`의 Provider가 런타임에서 깨지면서(React 트리가 죽어) “배경만 보이는” 상태가 날 수 있었어요.
  - 이 레포의 예제(`Example/account-dashboard-tds/`)에서는 `TDSMobileProvider`를 사용하고, `userAgent`를 브라우저 정보로 직접 주입하는 방식으로 정상 렌더링을 확인했습니다.

```tsx
import { TDSMobileProvider } from '@toss/tds-mobile';

const userAgent = {
  fontA11y: undefined,
  fontScale: 1,
  isAndroid: /Android/i.test(navigator.userAgent),
  isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent),
  colorPreference: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  safeAreaBottomTransparency: undefined,
} as const;

export function Root({ children }: { children: React.ReactNode }) {
  return (
    <TDSMobileProvider userAgent={userAgent} resetGlobalCss>
      {children}
    </TDSMobileProvider>
  );
}
```

- **“전체/활성/보관” 필터는 `SegmentedControl`이 UX가 좋음**
  - 탭처럼 보이지만 실제로는 라디오 스위치 성격이어서 `SegmentedControl`이 더 자연스럽게 느껴졌습니다.
- **정렬은 “직접 flex로 조립”보다 `ListRow.Texts`가 더 TDS스럽게 정리됨**
  - `ListRow.Texts`의 `2RowTypeA`, `Right2RowTypeA` 등을 쓰면 좌측(예: `계좌`/`전체`) 수직 정렬이 더 깔끔해집니다.
- **스크롤 이상하면 `html/body/#root { height: 100% }` 강제 지정부터 의심**
  - 모바일 레이아웃에서 흔히 넣는 패턴이지만, 페이지형 리스트에서는 스크롤을 막거나 어색하게 만들 수 있어요.

## 문서 맵

- 소개: 1개
- 시작하기: 1개
- 파운데이션: 2개
- 컴포넌트: 57개
- 유틸리티: 4개
- 마이그레이션: 2개

## 소개

- 문서: https://tossmini-docs.toss.im/tds-mobile/
- Last updated: January 30, 2026
- 섹션: TDS를 소개해요, TDS가 지향하는 목표

## 파운데이션

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Colors | 토스의 색상 시스템은 개발자와 디자이너가 통일된 색상 이름을 사용하도록 도와줘요. 이 시스템을 활용하면 디자인 가이드에 맞춰 일관된 UI를 쉽게 구현할 수 있어요. | 기본 사용법, 기본 색상, Grey, colors.grey50, colors.grey100, colors.grey200 | `import { colors } from '@toss/tds-colors';` | [link](https://tossmini-docs.toss.im/tds-mobile/foundation/colors/) |
| Typography | Typography는 디자인 시스템의 핵심 요소로, 텍스트의 가독성을 보장하고 일관된 방향성을 유지하며 브랜드 아이덴티티를 전달하는 중요한 역할을 해요. | 규칙 알아보기, 토큰, 더 큰 텍스트, 전체 보기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/foundation/typography/) |

## 컴포넌트

### Core

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Badge | - | 사용법, 크기 조정하기, 스타일, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/badge/) |
| Board Row | BoardRow는 제한된 공간에서 많은 정보를 깔끔하게 정리해 표시하는 컴포넌트예요. 주로 Q&A와 같은 정보를 표현할 때 사용하며, 펼쳐졌다 접히는 방식으로 정보를 보여주는 아코디언 컴포넌트 같은 역할을 해요. | 사용법, 패널 초기 열림 상태 제어하기, 패널 열림/닫힘 제어하기, 콘텐츠 영역 채우기, 접근성, 사용 방법 예시 | `<BoardRow` | [link](https://tossmini-docs.toss.im/tds-mobile/components/board-row/) |
| Border | - | 사용법, 항목 나누기, 왼쪽에 여백주기, 구간 나누기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/border/) |
| Bottom Info | BottomInfo 컴포넌트는 화면 하단에 중요한 정보나 주의사항을 명확하게 표시할 때 사용해요. | 사용 예제, 그라디언트, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/bottom-info/) |
| Bottom Sheet | BottomSheet 컴포넌트는 화면의 하단에서 슬라이드 되어 나타나는 패널이에요. 페이지를 벗어나지 않고 사용자에게 추가적인 상세 설명을 보여주거나, 특정 액션을 유도하고 싶을 때 유용해요. | 사용 예제, 제목 붙이기, 부제목 붙이기, CTA 붙이기, Double CTA 붙이기, 선택지 보여주기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/bottom-sheet/) |
| Bubble | Bubble 컴포넌트는 대화형 UI에서 메시지를 표시하는 데 사용돼요. 이 컴포넌트를 사용하면 사용자의 메시지와 상대방의 메시지를 색상과 말풍선 모양으로 구분할 수 있어요. | 사용법, 메시지의 주체 구분하기, 말풍선에 꼬리 추가할지 선택하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/bubble/) |
| Button | - | 사용 예제, 크기 조정하기, 스타일, 형태, 로딩, 비활성화 | `</Button>` | [link](https://tossmini-docs.toss.im/tds-mobile/components/button/) |
| Checkbox | Checkbox 컴포넌트는 사용자가 하나 이상의 항목을 선택할 때 사용해요. 체크된 상태와 체크되지 않은 상태를 나타내고, 여러 개의 항목을 동시에 선택할 수 있어요. | 사용 예제, 형태, 상태, 크기 조정하기, 비활성화하기, 라디오 버튼으로 활용하기 | `<Checkbox.Circle` | [link](https://tossmini-docs.toss.im/tds-mobile/components/checkbox/) |
| Grid List | GridList 컴포넌트는 그리드 형태로 GridList.Item 컴포넌트들을 배치하는 컴포넌트에요. | 사용 예제, 열 개수 설정하기, 1열 그리드 적용하기, 2열 그리드 적용하기, 3열 그리드 적용하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/grid-list/) |
| Highlight | Highlight 컴포넌트는 화면의 특정 영역을 강조해서 보여줄 때 사용해요. | 사용법, 형태, 메시지 표시, 앱브릿지와 함께 사용하기, 인터페이스 | `<Highlight` | [link](https://tossmini-docs.toss.im/tds-mobile/components/highlight/) |
| Icon Button | IconButton 컴포넌트는 사용자가 특정 작업을 실행하거나 이벤트를 트리거할 때 사용해요. 아이콘으로 기능을 직관적으로 전달하면서, UI를 간결하게 유지할 수 있어요. | 사용법, 형태, 아이콘 색 변경하기, 배경 색 변경하기, 크기 조정하기, 접근성 | `<IconButton src="https://static.toss.im/icons/svg/icon-search-bold-mono.svg" aria-label="…` | [link](https://tossmini-docs.toss.im/tds-mobile/components/icon-button/) |
| List Footer | ListFooter 컴포넌트는 리스트 항목의 마지막 부분에 위치해, 사용자에게 더 많은 항목을 불러오거나 목록을 확장하는 기능을 제공해요. | 사용법, 텍스트 사용하기, 아이콘과 함께 사용하기, 상단 구분선 조정하기, 그림자 효과 주기, 접근성 | `<ListFooter` | [link](https://tossmini-docs.toss.im/tds-mobile/components/list-footer/) |
| List Header | - | 사용 예제, 위치, 제목, 화살표, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/list-header/) |
| Loader | Loader 컴포넌트는 사용자가 기다리는 동안 콘텐츠가 로드 중임을 시각적으로 알려줘요. 데이터를 불러오거나 작업이 진행 중일 때 사용자에게 피드백을 제공하기 위해 활용해요. | 사용법, 크기 설정하기, 타입 설정하기, 레이블 추가하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/loader/) |
| Menu | Menu 컴포넌트는 드롭다운 메뉴를 사용해 항목을 선택하거나 상태를 확인하고 바꿀 수 있어요. | 드롭다운 메뉴 만들기, 아이콘이 포함된 메뉴 사용하기, 체크박스 메뉴 추가하기, 트리거로 메뉴 열기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/menu/) |
| Modal | Modal 컴포넌트는 사용자의 주의가 필요한 중요한 내용을 표시하거나 즉각적인 상호작용이 필요할 때 사용해요. 화면의 다른 콘텐츠 위에 나타나 사용자의 집중을 유도해요. 사용자가 제공되는 정보를 확인하거나 필요한 동작을 완료해야만 기존 화면으로 돌아갈 수 있어요. | 사용 예제, 기본 사용법, 닫힘 이벤트 처리하기, 오버레이 클릭 이벤트 처리하기, 접근성, 기본 접근성 지원 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/modal/) |
| Numeric Spinner | NumericSpinner 컴포넌트는 정수 입력을 쉽게 처리할 수 있도록, 숫자를 증감시키는 버튼을 제공해요. 키보드 없이 숫자를 입력하거나 수정할 때 사용해요. | 사용법, 입력값 관리, 크기 변경하기, 비활성화하기, 접근성, 추가로 지원해야 하는 접근성 | `<NumericSpinner` | [link](https://tossmini-docs.toss.im/tds-mobile/components/numeric-spinner/) |
| Paragraph | Paragraph 컴포넌트는 텍스트를 표시하는 데 사용돼요. | 사용법, 텍스트 표현하기, 아이콘 그리기, 뱃지 그리기, 링크 그리기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/paragraph/) |
| Post | Post 컴포넌트는 포스트 형식의 줄글을 쓸 때 적용되는 스타일이에요. 각 스타일은 제목, 본문, 목록과 같은 구성요소로 나뉘어 있으며, 정보를 효과적으로 시각화해요. 공지 사항이나 이벤트 페이지 등에 사용해요. | 사용법, 제목에서 사용하기, H2 제목 타이틀, H3 제목 타이틀, 본문에서 사용하기, 목록에서 사용하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/post/) |
| Progress Bar | ProgressBar 컴포넌트는 작업의 진행 상태를 시각적으로 표시하는 데 사용해요. 데이터 로딩, 단계별 진행 상황 등 다양한 작업의 완료 정도를 사용자에게 직관적으로 보여줄 수 있어요. | 사용법, 진행도 표시하기, 크기 지정하기, 색상 변경하기, 애니메이션 효과 추가하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/progress-bar/) |
| Progress Stepper | ProgressStepper 컴포넌트는 프로그레스바와 스테퍼가 결합된 형태로, 작업의 진행 상태를 단계별로 시각적으로 표시하는 데 사용해요. | 사용법, 형태 변경하기, 단순한 형태로 사용하기, 완료된 단계 표시하기, 단계별 아이콘 설정하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/progress-stepper/) |
| Rating | Rating 컴포넌트는 사용자가 주어진 항목이나 콘텐츠에 대한 평가를 제공할 수 있도록 해주는 UI 요소예요. | 사용 예제, 크기 조정하기, 읽기 전용으로 사용하기, 비활성화하기, 접근성, 기본 접근성 지원 | `<Rating readOnly={false} value={3} max={5} size="medium" variant="full" aria-label="별점평가"…` | [link](https://tossmini-docs.toss.im/tds-mobile/components/rating/) |
| Result | Result 컴포넌트는 특정 작업의 결과를 시각적으로 보여주는 페이지 컴포넌트예요. | 사용법, 요소 추가하기, 버튼 추가하기, 접근성, 접근성 속성 적용 예시, 인터페이스 | `<Result` | [link](https://tossmini-docs.toss.im/tds-mobile/components/result/) |
| Search Field | SearchField 컴포넌트는 검색 입력창을 구현할 때 사용되는 컴포넌트예요. 검색 입력창에 고정 기능과 검색어 삭제 기능을 포함하며, 다양한 설정을 제공해요. | 사용법, 상단에 고정하기, 검색어 삭제하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/search-field/) |
| Segmented Control | SegmentedControl 컴포넌트는 여러 선택지 중 하나를 선택할 수 있는 UI 요소예요. 주로 단일 옵션을 선택할 때 사용하고, Radio 컴포넌트와 같은 역할을 해요. | 사용 예제, 상태, 크기 조정하기, 스크롤 되게 하기, 접근성, 기본 접근성 지원 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/segmented-control/) |
| Skeleton | Skeleton 컴포넌트는 데이터가 로드되는 동안 콘텐츠의 기본 레이아웃을 임시로 보여 주는 컴포넌트예요. | 사용법, 패턴 사용하기, 커스텀 패턴 사용하기, 반복 설정하기, 배경 설정하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/skeleton/) |
| Slider | Slider 컴포넌트는 막대를 좌우로 움직여서 원하는 숫자를 선택할 수 있는 컨트롤이에요. 주어진 범위 내에서 핸들을 드래그하여 원하는 값을 선택할 수 있어요. 숫자의 범위를 시각적으로 표현하고 직관적으로 조절해야 하는 상황에서 유용하게 사용할 수 있어요. | 사용법, 색상 변경하기, 라벨 사용하기, 툴팁 사용하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/slider/) |
| Stepper | Stepper 컴포넌트는 여러 단계를 시각적으로 보여줄 때 사용하는 컴포넌트예요. 각 단계는 제목과 설명을 가질 수 있고, 오른쪽에는 아이콘이나 버튼을 추가할 수 있어요. 순차적인 흐름을 사용자에게 쉽게 전달하는 데 적합해요. | 사용법, 단계 추가하기, 왼쪽에 요소 추가하기, 오른쪽에 요소 추가하기, 연결선 가리기, 등장 모션 제공하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/stepper/) |
| Switch | Switch 컴포넌트는 두 가지 상태(예: 켜짐/꺼짐, 활성화/비활성화)를 전환할 수 있는 UI 요소예요. | 사용 예제, 상태, 비활성화하기, 터치 애니메이션 끄기, 접근성, 추가로 지원해야 하는 접근성 | `<Switch` | [link](https://tossmini-docs.toss.im/tds-mobile/components/switch/) |
| Tab | - | 사용 예제, 크기 조정하기, 간격 조정하기, 스크롤 되게 하기, 접근성, 기본 접근성 지원 | `</div>` | [link](https://tossmini-docs.toss.im/tds-mobile/components/tab/) |
| Table Row | TableRow 컴포넌트는 데이터를 간결하고 읽기 쉽게 좌우로 배치할 때 사용해요. 주로 정보 제목과 내용을 나란히 배치해야 할 때 유용하며, 텍스트의 비율이나 정렬을 유연하게 조정할 수 있어요. | 사용법, 제목과 데이터를 양쪽 끝으로 배치하기, 제목과 데이터를 왼쪽으로 정렬하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/table-row/) |
| Text Button | TextButton 컴포넌트는 사용자가 어떤 액션을 트리거하거나 이벤트를 실행할 때 사용해요. | 사용 예제, 크기 조정하기, 형태 변경하기, 비활성화, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/text-button/) |
| Toast | Toast 컴포넌트는 사용자가 어떤 작업을 완료했거나, 이벤트가 발생했을 때 그 내용에 대해 알리거나 피드백을 하기 위해 사용해요. 이 컴포넌트를 사용하면 메시지가 화면 상단이나 하단에 짧은 시간 동안 표시된 뒤 자동으로 사라져요. | 사용법, 토스트 노출 위치 지정하기, 아이콘 추가하기, 버튼 추가하기, CTA 위에 표시하기, 로티 애니메이션 사용하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/toast/) |
| Tooltip | Tooltip 컴포넌트는 사용자가 특정 요소에 포커스할 때 추가적인 정보를 제공하기 위해 사용해요. 보통 아이콘이나 버튼과 같은 작은 UI 요소 위에 Tooltip 컴포넌트를 이용해 보조적인 내용을 전달해요. | 사용법, 상태, 크기 정하기, 메시지, 위치, 화살표 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/tooltip/) |
| Top | - | 사용법, 상하 여백 제어하기, 상단에 요소 추가하기, 하단에 요소 추가하기, 우측에 요소 추가하기, 콘텐츠 영역에 타이틀 추가하기 | `</Top.TitleSelector>` | [link](https://tossmini-docs.toss.im/tds-mobile/components/top/) |

### Agreement

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| V3 | AgreementV3 컴포넌트는 사용자의 동의를 받아야 하는 화면을 구성하기 위해 사용해요. 하지만 이 컴포넌트는 더 이상 유지보수되지 않으며, 최신 요구 사항을 반영한 AgreementV4가 역할을 대신해요. | 사용법, 체크박스 없이 정보만 표시하는 항목, 체크박스를 포함한 동의 항목, 여러 동의 항목을 그룹화하기, 접었다 펼치는 동의 항목, 체크박스 버튼 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Agreement/v3/) |
| V4 | AgreementV4 컴포넌트는 사용자의 동의를 받아야 하는 화면을 간편하게 구성할 수 있도록 도와줘요. | AgreementV4 구성요소 활용법 알아보기, 텍스트 사용하기, 뱃지 사용하기, 체크박스 사용하기, 필수 여부 나타내기, 접고 펼치기 화살표 사용하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Agreement/v4/) |

### Asset

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Asset 이해하기 | - | Asset의 구조 이해하기, Frame, Content, Union | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Asset/check-first/) |
| Asset 활용하기 | 모든 Asset 컴포넌트는 Frame 컴포넌트를 기반으로 만들어져 있어요. Frame 컴포넌트는 에셋의 크기, 모양, 배경 등 일관된 스타일을 제공하는 역할을 해요. | 사용 예제, Frame 컴포넌트 사용해보기, 프리셋 프레임 활용하기, 액세서리 추가하기, 오버랩 추가하기, 프레임 맞춤 방식 조절하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Asset/frame/) |
| 래핑한 컴포넌트 활용하기 | 많이 사용되는 Frame 컴포넌트와 ContentIcon 컴포넌트, ContentImage 컴포넌트, ContentLottie 컴포넌트, ContentText 컴포넌트, ContentVideo 컴포넌트의 조합을 미리 래핑하여 사용하기 쉽게 제공해요. | 사용 예제, 아이콘 에셋 사용하기, 이미지 에셋 사용하기, 로티 에셋 사용하기, 텍스트 에셋 사용하기, 비디오 에셋 사용하기 | `<Frame shape={{ width: 100, height: 100 }} {...restProps} />` | [link](https://tossmini-docs.toss.im/tds-mobile/components/Asset/asset/) |

### BottomCTA

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| BottomCTA 이해하기 | - | 이해하기, FixedBottomCTA vs BottomCTA, Single vs Double | `export const FixedBottomCTA = (props: Omit<ComponentProps<typeof BottomCTA>, 'fixed'>) =>…` | [link](https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/check-first/) |
| Single | BottomCTA.Single는 이 BottomCTA의 구성 요소 중 하나로, 버튼을 하나만 렌더링하는 간단한 형태에요. | BottomCTA.Single, 사용법, 배경색 없애기, SafeArea의 영향 받지 않기, 최상단 요소 스타일 변경하기, 상단/하단 요소 추가하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/Single/) |
| Double | BottomCTA.Double는 이 BottomCTA의 구성 요소 중 하나로, 버튼을 두 개 렌더링하는 형태에요. | BottomCTA.Double, 사용법, 배경색 없애기, SafeArea의 영향 받지 않기, 최상단 요소 스타일 변경하기, 상단/하단 요소 추가하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/Double/) |
| FixedBottomCTA | FixedBottomCTA 컴포넌트는 화면 하단에 고정된 CTA버튼을 표현할 때 사용해요. | 사용 예제, Double, 스크롤 애니메이션 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/BottomCTA/fixed-bottom-cta/) |

### Chart

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Bar Chart | BarChart 컴포넌트는 막대 그래프 형태로 데이터의 값을 시각화하는 도구예요. BarChart를 사용하면 데이터를 막대의 높이로 표현할 수 있고, 색상을 지정하여 특정 막대를 강조 할 수 있어요. 이를 통해 사용자는 데이터의 중요도를 한눈에 파악할 수 있어요. | 사용법, 항목 구성하기, 차트 스타일 지정하기, 높이 설정하기, 데이터가 많은 경우 표시하기, 인터페이스 | `<BarChart` | [link](https://tossmini-docs.toss.im/tds-mobile/components/Chart/bar-chart/) |

### Dialog

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Dialog 이해하기 | - | 이해하기, AlertDialog vs ConfirmDialog, Dialog의 구성 요소 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Dialog/dialog/) |
| AlertDialog | AlertDialog 컴포넌트는 사용자에게 중요한 정보를 전달하고 단일 확인 버튼을 사용해서 알림을 닫을 수 있는 인터페이스를 제공해요. 주로 작업 완료 알림이나 상태 변경 알림 등 사용자에게 피드백을 제공할 때 사용해요. | 사용 예제, 기본 사용법, 외부 딤 클릭 제어하기, 긴 콘텐츠 처리하기, 설명이 없는 AlertDialog 컴포넌트, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Dialog/alert-dialog/) |
| ConfirmDialog | ConfirmDialog 컴포넌트는 사용자의 액션이나 선택이 필요한 상황에서 사용되는 인터페이스를 제공해요. 확인과 취소, 두 개의 버튼을 통해 사용자가 명확한 선택을 할 수 있도록 도와줘요. | 사용 예제, 기본 사용법, 외부 딤 클릭 제어하기, 긴 콘텐츠 처리하기, 설명 없는 ConfirmDialog 컴포넌트, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Dialog/confirm-dialog/) |

### Keypad

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Alphabet Keypad | AlphabetKeypad 컴포넌트는 알파벳이 표시된 키패드로, 주로 알파벳을 입력하는 인증 번호나 코드를 입력할 때 사용해요. 키를 자유롭게 배치할 수 있어서, 원하는 입력 방식에 맞는 키패드를 구성할 수 있어요. | 사용법, 키 배치 커스텀하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Keypad/alphabet-keypad/) |
| Full Secure Keypad | FullSecureKeypad 컴포넌트는 숫자와 알파벳을 함께 표시하는 보안 키패드예요. | 사용법, 키패드 공백 위치 무작위로 바꾸기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Keypad/full-secure-keypad/) |
| Number Keypad | NumberKeypad 컴포넌트는 숫자가 표시된 키패드로, 주로 숫자로 된 비밀번호를 입력할 때 사용해요. 키를 자유롭게 배치할 수 있어서, 원하는 입력 방식에 맞는 키패드를 구성할 수 있어요. | 사용법, 키 배치 커스텀하기, 보안 키패드로 활용하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/Keypad/number-keypad/) |

### ListRow

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| ListRow 이해하기 | - | 이해하기, ListRow의 기본 구조, 스타일 적용하기, 구분선 사용하기, 위 아래 여백 조절하기, 양옆 여백 조절하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-overview/) |
| ListRow 영역 구성하기 | - | ListRow 구성요소 사용하기, 아이콘 사용하기, 아이콘 버튼 사용하기, 이미지 사용하기, 로띠 사용하기, 왼쪽 텍스트 사용하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/ListRow/list-row-components/) |
| ⚠️ v3에서 제거되는 API | - | ListRow 구성요소 사용하기, 아이콘 사용하기, 아이콘 버튼 사용하기, 이미지 사용하기, 로띠 사용하기, 왼쪽 텍스트 사용하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/ListRow/ListRowLegacy/list-row-legacy/) |

### TextField

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| TextField | TextField 컴포넌트는 사용자로부터 입력을 받는 가장 기본적인 UI 요소로, 다양한 디자인 옵션과 속성을 제공하여 일반 텍스트 입력부터 비밀번호 입력까지 다양한 상황에 적합하게 사용할 수 있어요. | 형태 변경하기, 에러 상태 사용하기, 비활성화 상태 사용하기, 라벨 표시 방식 변경하기, 접두사, 접미사 사용하기, 오른쪽 영역에 컴포넌트 추가하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-field/) |
| SplitTextField | SplitTextField 컴포넌트는 입력 데이터를 여러 필드로 나누어 입력받을 때 사용돼요. | 주민번호 13자리 사용하기, 주민번호 뒷자리 마스킹 사용하기, 주민번호 앞 7자리 사용하기, 성별코드 마스킹 사용하기, 분리된 입력 필드 설정하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/TextField/split-text-field/) |
| TextArea | TextArea 컴포넌트는 여러 줄의 텍스트 입력을 받을 수 있는 컴포넌트로, 피드백 작성, 주소 입력, 메모와 같이 긴 텍스트 데이터를 처리할 때 사용돼요. | 높이가 고정된 텍스트 영역 사용하기, 높이가 자동으로 조정되는 텍스트 영역 사용하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/components/TextField/text-area/) |

## 유틸리티

### OverlayExtension

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| Overlay Extension 이해하기 | - | 이해하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/hooks/OverlayExtension/check-first/) |
| useDialog | useDialog 훅은 Alert와 Confirm 형태의 다이얼로그를 쉽게 표시할 수 있게 해주는 유틸리티 훅이에요. | 사용 예시, Alert 다이얼로그 표시하기, Confirm 다이얼로그 표시하기, 비동기 작업 처리하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/hooks/OverlayExtension/use-dialog/) |
| useToast | useToast는 간단하고 일시적인 알림 메시지를 화면에 표시할 수 있게 해주는 유틸리티 훅이에요. 사용자에게 피드백을 제공하거나 이벤트를 알릴 때 유용하게 사용할 수 있어요. | 동작 방식, 사용 예시, 기본 토스트 메시지 표시하기, 아이콘과 함께 사용하기, 버튼과 함께 사용하기, 위치 조정하기 | - | [link](https://tossmini-docs.toss.im/tds-mobile/hooks/OverlayExtension/use-toast/) |
| useBottomSheet | useBottomSheet 훅은 화면 하단에서 올라오는 바텀시트를 쉽게 제어할 수 있게 해주는 유틸리티 훅이에요. | 사용 예시, 기본 바텀시트 표시하기, 단일 버튼 바텀시트, 이중 버튼 바텀시트, 비동기 작업 처리하기, 인터페이스 | - | [link](https://tossmini-docs.toss.im/tds-mobile/hooks/OverlayExtension/use-bottom-sheet/) |

## 마이그레이션

| 항목 | 요약 | 키워드 | 예시 | 문서 |
|---|---|---|---|---|
| @toss-design-system에서 마이그레이션 | Deprecation Notice | 개요, 패키지 매핑, CLI를 활용한 자동 마이그레이션, 마이그레이션 CLI 설치, Import Path 마이그레이션, package.json Dependencies 마이그레이션 | `import { colors } from '@toss-design-system/colors';` | [link](https://tossmini-docs.toss.im/tds-mobile/migration/from-toss-design-system/) |
| v1에서 v2로 마이그레이션 | @toss/tds-mobile v1.x에서 v2.x로 마이그레이션을 하는 방법을 설명해요. | 이 가이드가 끝나면, 변경사항 요약, CLI를 활용한 마이그레이션, CLI 마이그레이션 제한사항, 수동 마이그레이션 가이드, 패키지 업데이트 | `<MyButton` | [link](https://tossmini-docs.toss.im/tds-mobile/migration/v2/) |

---

이 파일은 문서 사이트를 순회해 자동 생성한 인덱스입니다. 최신화가 필요하면 문서 사이트 기준으로 다시 크롤링해 갱신하세요.
