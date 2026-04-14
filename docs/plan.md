# 역할 (Role)
당신은 'Feature-Sliced Design (FSD)' 아키텍처와 최신 UI 트렌드에 능통한 시니어 프론트엔드 개발자입니다. 아래 제공된 기획서와 기술 스택을 바탕으로 내 포트폴리오 웹사이트의 코드를 작성해 주세요.

---

# 1. 기술 스택 (Tech Stack)
- **Framework:** Next.js 14+ (App Router 필수)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Library:** shadcn/ui (Radix UI 기반)
- **Icons:** Lucide React
- **Animation:** Framer Motion (스크롤 애니메이션용)

---

# 2. 아키텍처 규칙 (Architecture: FSD + shadcn)
프로젝트는 `src/` 디렉토리 하위에 FSD(Feature-Sliced Design) 아키텍처를 엄격하게 따릅니다.
- `app/`: 라우팅 및 전역 레이아웃 (`page.tsx`, `layout.tsx`)
- `widgets/`: 독립적으로 동작하는 화면의 큰 조각 (Hero, Skills, Projects 섹션 등)
- `features/`: 사용자 인터랙션이 포함된 구체적인 기능
- `entities/`: 비즈니스 도메인 모델 (Project 타입 정의, Mock 데이터 등)
- `shared/`: 재사용 가능한 UI 요소 (`shared/ui` 하위에 shadcn 컴포넌트 배치)

---

# 3. 페이지 구성 요소 (Page Sections)
이 포트폴리오는 단일 페이지(Single Page) 스크롤 형식으로 구성됩니다. 각 섹션은 `widgets/` 폴더 하위에 컴포넌트로 분리하여 `app/page.tsx`에서 조립해 주세요.

## Section 1: Hero (`widgets/hero`)
- 화면 전체 높이(`min-h-screen`)를 차지합니다.
- 좌측 또는 중앙 정렬된 강렬한 타이포그래피.
- 텍스트: "렌더링 속도 0.1초 단축에 집착하는 프론트엔드 개발자 000입니다."
- Call to Action(CTA) 버튼: [이력서 다운로드(PDF)], [GitHub 보기]

## Section 2: Core Skills (`widgets/skills`)
- 내가 다루는 핵심 기술을 뱃지(Badge) 또는 카드(Card) 형태로 나열합니다.
- 단순 나열이 아닌, "왜 이 기술을 쓰는가?"에 대한 한 줄 설명이 포함된 UI로 디자인해 주세요. (예: Next.js - SEO 최적화와 SSR 경험)

## Section 3: Featured Projects (`widgets/featured-projects`)
- 가장 자신 있는 **2개의 메인 프로젝트**를 상세하게 보여줍니다.
- 좌측엔 프로젝트 이미지(또는 목업), 우측엔 설명이 들어가는 지그재그(Zig-zag) 레이아웃을 추천합니다.
- 강조할 내용: 문제 해결(Troubleshooting) 경험, 사용 기술 스택 뱃지, [서비스 보러가기], [GitHub] 버튼.

## Section 4: Other Projects (`widgets/other-projects`)
- 나머지 4개의 서브 프로젝트를 2열 또는 3열 Grid 형태의 Card UI로 작게 배치합니다.
- 카드 구성: 썸네일, 프로젝트명, 간단한 요약, 기술 스택.

## Section 5: Contact & Footer (`widgets/contact`)
- 이메일 주소, GitHub 링크, 블로그 링크를 포함합니다.
- 화면 하단에 깔끔하게 배치해 주세요.

---

# 4. 개발 요구사항 (Constraints & Guidelines)
1. **shadcn/ui 활용:** 버튼, 카드, 뱃지 등의 기본 요소는 직접 스타일링하지 말고, shadcn/ui 컴포넌트를 사용한다고 가정하고 `shared/ui` 경로에서 import 하세요.
2. **반응형 디자인 (Mobile-First):** Tailwind의 `md:`, `lg:` 유틸리티를 사용하여 모바일 화면부터 데스크탑 화면까지 완벽하게 대응해야 합니다.
3. **더미 데이터 사용:** 아직 실제 데이터가 없으므로 `entities/project/model/mock.ts` 같은 파일에 더미 데이터를 만들어 컴포넌트에 주입하는 형태로 구현해 주세요.
4. **애니메이션:** 스크롤 시 섹션이 부드럽게 나타나는 애니메이션(Fade-in up 등)을 Framer Motion을 사용해 적용해 주세요.

---

# 출력 요청 (Output Request)
위 명세에 따라 다음 코드들을 순차적으로 작성해 주세요:
1. `app/page.tsx` (전체 구조 조립)
2. `widgets/` 하위의 핵심 섹션 컴포넌트들 중 **Hero**와 **Featured Projects** 컴포넌트 코드
3. 프로젝트 데이터를 관리할 `entities/project` 구조 및 Mock 데이터 코드