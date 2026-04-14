"use client";

import { SectionWrapper } from "@/shared/ui/section-wrapper";
import { motion } from "framer-motion";

interface Skill {
  name: string;
  reason: string;
  icon: string;
  level: "expert" | "proficient" | "familiar";
}

const skills: Skill[] = [
  {
    name: "Next.js",
    reason: "App Router 기반 SSR/SSG로 SEO 최적화와 초기 로딩 성능 극대화",
    icon: "▲",
    level: "expert",
  },
  {
    name: "TypeScript",
    reason: "컴파일 타임 타입 검사로 런타임 에러를 사전에 차단하고 코드 신뢰성 향상",
    icon: "TS",
    level: "expert",
  },
  {
    name: "React",
    reason: "컴포넌트 단위 재사용성과 선언적 UI로 복잡한 상태 관리를 단순화",
    icon: "⚛",
    level: "expert",
  },
  {
    name: "Tailwind CSS",
    reason: "유틸리티 퍼스트 방식으로 디자인 시스템 없이도 일관된 UI 구축 가능",
    icon: "🌊",
    level: "expert",
  },
  {
    name: "Zustand",
    reason: "보일러플레이트 없는 경량 상태 관리로 Redux 대비 번들 크기 최소화",
    icon: "🐻",
    level: "proficient",
  },
  {
    name: "React Query",
    reason: "서버 상태와 클라이언트 상태를 분리해 캐싱·동기화 복잡도를 획기적으로 감소",
    icon: "🔄",
    level: "proficient",
  },
  {
    name: "Framer Motion",
    reason: "선언적 애니메이션 API로 인터랙션 개발 생산성을 높이고 사용자 경험 향상",
    icon: "✨",
    level: "proficient",
  },
  {
    name: "PostgreSQL",
    reason: "복잡한 관계형 데이터와 트랜잭션 처리에 최적화된 안정적인 데이터베이스",
    icon: "🐘",
    level: "familiar",
  },
];

const levelLabel: Record<Skill["level"], string> = {
  expert: "주력",
  proficient: "능숙",
  familiar: "학습중",
};

const levelColor: Record<Skill["level"], string> = {
  expert: "bg-indigo-50 border-indigo-200 text-indigo-700",
  proficient: "bg-emerald-50 border-emerald-200 text-emerald-700",
  familiar: "bg-amber-50 border-amber-200 text-amber-700",
};

export function Skills() {
  return (
    <SectionWrapper id="skills" className="bg-slate-50">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Core Skills
          </h2>
          <p className="text-slate-500">
            단순히 쓸 줄 아는 것을 넘어, 왜 이 기술을 선택하는지 이유를 압니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.07 }}
              className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-lg font-bold text-slate-700 group-hover:bg-indigo-100 group-hover:text-indigo-700 transition-colors">
                {skill.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{skill.name}</span>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-medium ${levelColor[skill.level]}`}
                  >
                    {levelLabel[skill.level]}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-slate-500">{skill.reason}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
