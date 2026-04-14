import { Project } from "./types";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "실시간 협업 태스크 관리 앱",
    summary: "WebSocket 기반의 실시간 협업 태스크 관리 서비스",
    description:
      "팀원들과 실시간으로 태스크를 생성·수정·삭제하고, 칸반 보드 형식으로 업무 흐름을 시각화하는 SaaS 서비스입니다. Next.js App Router와 Server Components를 적극 활용해 초기 로딩 성능을 극대화했습니다.",
    troubleshooting:
      "웹소켓 연결이 끊어질 때 상태 불일치 문제가 발생했습니다. 낙관적 업데이트(Optimistic Update)와 재연결 시 서버 상태 동기화 로직을 구현해 데이터 정합성을 유지하고, 사용자가 오프라인 상태에서도 작업을 이어갈 수 있도록 개선했습니다.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "Socket.io", "PostgreSQL"],
    imageUrl: "/projects/project1.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project1",
    featured: true,
  },
  {
    id: "project-2",
    title: "AI 기반 코드 리뷰 도우미",
    summary: "LLM을 활용한 PR 자동 코드 리뷰 서비스",
    description:
      "GitHub PR이 열리면 자동으로 LLM이 코드를 분석하고 리뷰 코멘트를 달아주는 서비스입니다. 사용자는 리뷰 기준을 커스터마이징할 수 있으며, 팀의 코딩 컨벤션을 학습시킬 수 있습니다.",
    troubleshooting:
      "대용량 diff를 처리할 때 LLM 토큰 한도 초과 문제가 발생했습니다. diff를 의미 단위로 청킹(chunking)하고 병렬 처리 후 결과를 병합하는 파이프라인을 설계해 토큰 초과 없이 1000줄 이상의 PR도 안정적으로 처리하게 되었습니다.",
    techStack: ["Next.js", "TypeScript", "OpenAI API", "GitHub API", "Vercel Edge Functions", "Redis"],
    imageUrl: "/projects/project2.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project2",
    featured: true,
  },
  {
    id: "project-3",
    title: "개인 재무 대시보드",
    summary: "소비 패턴 분석 및 예산 관리 웹앱",
    description: "월별 소비 패턴을 분석하고 예산을 시각적으로 관리할 수 있는 대시보드입니다.",
    troubleshooting: "차트 렌더링 성능 최적화를 위해 React.memo와 useMemo를 활용했습니다.",
    techStack: ["React", "TypeScript", "Recharts", "Supabase"],
    imageUrl: "/projects/project3.png",
    githubUrl: "https://github.com/example/project3",
    featured: false,
  },
  {
    id: "project-4",
    title: "오픈소스 UI 컴포넌트 라이브러리",
    summary: "접근성을 고려한 React 컴포넌트 라이브러리",
    description: "WAI-ARIA 가이드라인을 준수하는 접근성 높은 UI 컴포넌트 라이브러리입니다.",
    troubleshooting: "각 컴포넌트의 키보드 내비게이션과 스크린리더 호환성을 체계적으로 테스트하고 개선했습니다.",
    techStack: ["React", "TypeScript", "Storybook", "Vitest", "Radix UI"],
    imageUrl: "/projects/project4.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project4",
    featured: false,
  },
  {
    id: "project-5",
    title: "이커머스 상품 검색 최적화",
    summary: "Elasticsearch 기반 상품 검색 성능 개선 프로젝트",
    description: "기존 LIKE 쿼리 기반 검색을 Elasticsearch로 마이그레이션해 검색 응답속도를 대폭 개선한 프로젝트입니다.",
    troubleshooting: "한국어 형태소 분석기 tuning으로 검색 정확도를 높이고 인덱싱 전략을 최적화했습니다.",
    techStack: ["Next.js", "TypeScript", "Elasticsearch", "Node.js", "Docker"],
    imageUrl: "/projects/project5.png",
    githubUrl: "https://github.com/example/project5",
    featured: false,
  },
  {
    id: "project-6",
    title: "날씨 기반 옷차림 추천 앱",
    summary: "현재 날씨를 분석해 옷차림을 추천하는 PWA",
    description: "위치 기반 실시간 날씨 데이터를 분석해 오늘의 옷차림을 추천해주는 Progressive Web App입니다.",
    troubleshooting: "PWA 오프라인 모드에서 캐싱 전략(Stale-While-Revalidate)을 적용해 끊김 없는 UX를 구현했습니다.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Weather API", "PWA"],
    imageUrl: "/projects/project6.png",
    liveUrl: "https://example.com",
    githubUrl: "https://github.com/example/project6",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);
