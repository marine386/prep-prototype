import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  MessageSquare,
  Mic,
  Phone,
  Presentation,
  RotateCcw,
  Save,
  UserRound,
  Video,
  XCircle
} from "lucide-react";

const NAVY = "#071C2F";
const MINT = "#55E6C1";
const LIGHT = "#F4F7F8";
const GRAY = "#7A8793";

const screens = ["splash", "home", "select", "brief", "camera", "analyzing", "feedback", "saved"];

const situations = [
  { id: "interview", title: "첫 면접", desc: "1분 자기소개와 첫인상 준비", icon: Briefcase, active: true },
  { id: "presentation", title: "첫 발표", desc: "말의 흐름과 시선 처리 연습", icon: Presentation },
  { id: "call", title: "전화 문의", desc: "모르는 내용을 묻는 대화 연습", icon: Phone },
  { id: "contract", title: "계약 질문", desc: "계약 전 확인해야 할 질문 연습", icon: FileText },
  { id: "refusal", title: "거절하기", desc: "부담스럽지 않게 의사 표현하기", icon: XCircle }
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Button({ children, className = "", type = "button", ...props }) {
  return (
    <button
      type={type}
      className={cx(
        "inline-flex items-center justify-center rounded-2xl transition duration-150 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Card({ children, className = "", ...props }) {
  return (
    <div className={cx("rounded-3xl border border-slate-200 bg-white", className)} {...props}>
      {children}
    </div>
  );
}

function CardContent({ children, className = "", ...props }) {
  return (
    <div className={cx("p-6", className)} {...props}>
      {children}
    </div>
  );
}

function PrepLogo({ size = "md" }) {
  const scale = size === "lg" ? "scale-125" : size === "sm" ? "scale-75" : "scale-100";
  return (
    <div className={`flex origin-left items-center gap-3 ${scale}`}>
      <div className="relative h-8 w-12">
        <span className="absolute left-0 top-3 h-2 w-2 rounded-full" style={{ background: MINT }} />
        <span className="absolute left-4 top-3 h-2 w-2 rounded-full" style={{ background: MINT }} />
        <span className="absolute left-8 top-3 h-2 w-2 rounded-full" style={{ background: MINT }} />
        <span
          className="absolute left-5 top-[15px] h-[2px] w-8 origin-left rotate-[-24deg] rounded-full"
          style={{ background: MINT }}
        />
        <span
          className="absolute right-0 top-0 h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent"
          style={{ borderLeftColor: MINT }}
        />
      </div>
      <div className="text-3xl font-black tracking-[-0.08em]" style={{ color: NAVY }}>
        PREP
      </div>
    </div>
  );
}

function PhoneFrame({ children }) {
  return (
    <div className="mx-auto flex min-h-screen w-full items-center justify-center bg-slate-100 p-4">
      <div className="relative h-[812px] w-[375px] overflow-hidden rounded-[42px] border-[10px] border-slate-950 bg-white shadow-2xl max-[430px]:h-[100dvh] max-[430px]:w-full max-[430px]:rounded-[34px] max-[430px]:border-[8px]">
        <div className="absolute left-1/2 top-2 z-50 h-6 w-32 -translate-x-1/2 rounded-full bg-slate-950" />
        <div className="h-full w-full overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

function Header({ title, onBack, step }) {
  return (
    <div className="flex items-center justify-between px-5 pb-4 pt-12">
      <button onClick={onBack} className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100">
        <ArrowLeft size={19} />
      </button>
      <div className="text-center">
        <p className="text-xs font-semibold" style={{ color: GRAY }}>
          {step}
        </p>
        <h2 className="text-lg font-bold" style={{ color: NAVY }}>
          {title}
        </h2>
      </div>
      <div className="h-10 w-10" />
    </div>
  );
}

function BottomButton({ children, onClick, muted = false }) {
  return (
    <Button
      onClick={onClick}
      className="h-14 w-full rounded-2xl text-base font-bold shadow-lg"
      style={{ background: muted ? "#E7EEF0" : MINT, color: NAVY }}
    >
      {children}
      {!muted && <ChevronRight className="ml-1" size={19} />}
    </Button>
  );
}

function Splash({ next }) {
  return (
    <div className="flex h-full flex-col justify-between p-7" style={{ background: LIGHT }}>
      <div />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <PrepLogo size="lg" />
        <div className="space-y-3">
          <h1 className="text-4xl font-black leading-tight tracking-[-0.06em]" style={{ color: NAVY }}>
            경험은
            <br />
            행동의 시작이 됩니다.
          </h1>
          <p className="text-[15px] leading-7" style={{ color: GRAY }}>
            PREP은 AI 기반 상황 경험을 통해
            <br />
            실전 전에 행동할 수 있는 경험을 만듭니다.
          </p>
        </div>
      </motion.div>
      <BottomButton onClick={next}>PREP 시작하기</BottomButton>
    </div>
  );
}

function Home({ next, goSelect }) {
  return (
    <div className="h-full overflow-y-auto px-5 pb-6 pt-12" style={{ background: LIGHT }}>
      <div className="mb-7 flex items-center justify-between">
        <PrepLogo size="sm" />
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm">
          <UserRound size={19} />
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm font-semibold" style={{ color: GRAY }}>
          오늘의 PREP
        </p>
        <h1 className="mt-1 text-3xl font-black tracking-[-0.05em]" style={{ color: NAVY }}>
          첫 면접 자기소개
        </h1>
      </div>

      <Card className="mb-5 overflow-hidden rounded-[28px] border-0 shadow-sm">
        <CardContent className="p-0">
          <div className="p-5 text-white" style={{ background: NAVY }}>
            <div className="mb-14 flex items-center justify-between">
              <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: MINT, color: NAVY }}>
                추천 상황
              </span>
              <Briefcase size={24} />
            </div>
            <h2 className="text-2xl font-black tracking-[-0.05em]">실전 전, 먼저 말해보기</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              1분 자기소개를 촬영하고 AI 피드백으로 말의 흐름을 점검합니다.
            </p>
          </div>
          <div className="bg-white p-4">
            <BottomButton onClick={next}>추천 PREP 진행하기</BottomButton>
          </div>
        </CardContent>
      </Card>

      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold" style={{ color: NAVY }}>
          상황별 PREP
        </h3>
        <button onClick={goSelect} className="text-sm font-bold" style={{ color: "#0AAE91" }}>
          전체보기
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {situations.slice(1, 5).map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.id} className="rounded-3xl bg-white p-4 shadow-sm">
              <Icon size={22} style={{ color: NAVY }} />
              <p className="mt-4 text-sm font-bold" style={{ color: NAVY }}>
                {s.title}
              </p>
              <p className="mt-1 text-xs leading-5" style={{ color: GRAY }}>
                {s.desc}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Select({ next, back }) {
  return (
    <div className="h-full overflow-y-auto pb-6" style={{ background: LIGHT }}>
      <Header title="상황 선택" step="STEP 01" onBack={back} />
      <div className="px-5">
        <h1 className="mb-2 text-2xl font-black tracking-[-0.04em]" style={{ color: NAVY }}>
          어떤 순간을 준비할까요?
        </h1>
        <p className="mb-5 text-sm leading-6" style={{ color: GRAY }}>
          검색으로는 알기 어려운 실전 감각을 상황별로 경험합니다.
        </p>
        <div className="space-y-3">
          {situations.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.id}
                onClick={s.active ? next : undefined}
                className={`w-full rounded-3xl p-4 text-left shadow-sm ${s.active ? "bg-white" : "bg-white/70"}`}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl"
                    style={{ background: s.active ? MINT : "#E9EEF0", color: NAVY }}
                  >
                    <Icon size={21} />
                  </div>
                  <div className="flex-1">
                    <p className="font-black" style={{ color: NAVY }}>
                      {s.title}
                    </p>
                    <p className="mt-1 text-xs" style={{ color: GRAY }}>
                      {s.desc}
                    </p>
                  </div>
                  {s.active && <ChevronRight size={20} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Brief({ next, back }) {
  const points = ["첫 문장은 짧게 시작하기", "경험을 하나 이상 포함하기", "말 속도는 1분 기준 350자 내외", "마지막에 지원 의지 정리하기"];
  return (
    <div className="h-full overflow-y-auto pb-6" style={{ background: LIGHT }}>
      <Header title="상황 브리프" step="STEP 02" onBack={back} />
      <div className="px-5">
        <div className="mb-5 rounded-[30px] p-5 text-white" style={{ background: NAVY }}>
          <p className="mb-3 text-xs font-bold" style={{ color: MINT }}>
            INTERVIEW PREP
          </p>
          <h1 className="text-3xl font-black leading-tight tracking-[-0.05em]">
            첫 면접
            <br />
            1분 자기소개
          </h1>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            목표는 짧은 시간 안에 나의 강점과 지원 이유를 자연스럽게 말하는 것입니다.
          </p>
        </div>

        <h3 className="mb-3 font-black" style={{ color: NAVY }}>
          오늘의 체크포인트
        </h3>
        <div className="space-y-3">
          {points.map((p, i) => (
            <div key={p} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-black"
                style={{ background: MINT, color: NAVY }}
              >
                {i + 1}
              </span>
              <p className="text-sm font-semibold" style={{ color: NAVY }}>
                {p}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-3xl bg-white p-5 shadow-sm">
          <p className="text-xs font-bold" style={{ color: GRAY }}>
            AI GUIDE
          </p>
          <p className="mt-2 text-sm leading-6" style={{ color: NAVY }}>
            카메라를 보고 실제 면접장이라고 생각하며 1분 동안 말해보세요. PREP은 말의 흐름, 시선, 속도, 핵심
            내용을 점검합니다.
          </p>
        </div>

        <div className="mt-6">
          <BottomButton onClick={next}>촬영 리허설 시작</BottomButton>
        </div>
      </div>
    </div>
  );
}

function Camera({ next, back }) {
  const [recording, setRecording] = useState(false);
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!recording) return undefined;
    const timer = setInterval(() => setTime((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [recording]);

  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  return (
    <div className="h-full bg-slate-950 text-white">
      <div className="flex items-center justify-between px-5 pb-4 pt-12">
        <button onClick={back} className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
          <ArrowLeft size={19} />
        </button>
        <div className="text-center">
          <p className="text-xs font-semibold text-slate-400">STEP 03</p>
          <h2 className="text-lg font-bold">촬영 리허설</h2>
        </div>
        <div className="h-10 w-10" />
      </div>
      <div className="px-5">
        <div className="relative h-[470px] overflow-hidden rounded-[34px] bg-slate-800">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-700 to-slate-900" />
          <div className="absolute left-1/2 top-24 h-32 w-32 -translate-x-1/2 rounded-full border-4 border-white/20 bg-white/10" />
          <div className="absolute left-1/2 top-60 h-44 w-52 -translate-x-1/2 rounded-[45%] border-4 border-white/15 bg-white/10" />
          <div className="absolute left-5 top-5 rounded-full bg-black/30 px-3 py-1 text-xs font-bold">
            {recording ? `REC ${mm}:${ss}` : "READY"}
          </div>
          {recording && <div className="absolute right-6 top-6 h-3 w-3 animate-pulse rounded-full bg-red-500" />}
          <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-black/40 p-4 backdrop-blur">
            <p className="text-xs font-bold" style={{ color: MINT }}>
              GUIDE SENTENCE
            </p>
            <p className="mt-2 text-sm leading-6">“안녕하세요. 저는 ___ 경험을 통해 ___ 역량을 키웠습니다.”</p>
          </div>
        </div>
        <div className="mt-6 flex items-center justify-center gap-5">
          <button className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Mic size={22} />
          </button>
          {!recording ? (
            <button
              onClick={() => setRecording(true)}
              className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white bg-red-500"
            >
              <Video size={28} />
            </button>
          ) : (
            <button
              onClick={next}
              className="flex h-20 w-20 items-center justify-center rounded-full"
              style={{ background: MINT, color: NAVY }}
            >
              <CheckCircle2 size={32} />
            </button>
          )}
          <button className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
            <Eye size={22} />
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-slate-400">
          {recording ? "촬영을 마치려면 가운데 버튼을 누르세요." : "가운데 버튼을 눌러 리허설을 시작하세요."}
        </p>
      </div>
    </div>
  );
}

function Analyzing({ next }) {
  useEffect(() => {
    const timer = setTimeout(next, 2600);
    return () => clearTimeout(timer);
  }, [next]);

  const items = ["말의 흐름", "시선 처리", "말 속도", "핵심 내용", "자세 안정감"];

  return (
    <div className="flex h-full flex-col justify-center p-7" style={{ background: NAVY }}>
      <div className="mb-10 flex justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="relative h-28 w-28 rounded-full border-4 border-slate-700"
          style={{ borderTopColor: MINT }}
        >
          <div
            className="absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: MINT }}
          />
        </motion.div>
      </div>
      <h1 className="text-center text-3xl font-black leading-tight tracking-[-0.05em] text-white">
        PREP이 리허설을
        <br />
        분석하고 있습니다.
      </h1>
      <p className="mt-4 text-center text-sm leading-6 text-slate-400">
        평가가 아니라, 실전 전 놓치기 쉬운 점검 포인트를 찾는 과정입니다.
      </p>
      <div className="mt-10 space-y-3">
        {items.map((it, i) => (
          <motion.div
            key={it}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.22 }}
            className="flex items-center justify-between rounded-2xl bg-white/10 p-4 text-white"
          >
            <span className="text-sm font-semibold">{it} 분석</span>
            <CheckCircle2 size={18} style={{ color: MINT }} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Feedback({ next, restart, back }) {
  const feedbacks = [
    { label: "말 속도", value: "조금 빠름", desc: "문장 사이에 1초 정도 쉼을 넣으면 안정적으로 들립니다." },
    { label: "시선", value: "아래 시선 많음", desc: "핵심 문장을 말할 때는 카메라 정면을 바라보세요." },
    { label: "답변 구조", value: "경험은 좋음", desc: "지원 이유가 마지막에 한 번 더 정리되면 좋습니다." }
  ];

  return (
    <div className="h-full overflow-y-auto pb-6" style={{ background: LIGHT }}>
      <Header title="AI 피드백" step="STEP 04" onBack={back} />
      <div className="px-5">
        <div className="mb-5 rounded-[30px] bg-white p-5 shadow-sm">
          <p className="text-xs font-bold" style={{ color: "#0AAE91" }}>
            OVERALL FEEDBACK
          </p>
          <h1 className="mt-2 text-2xl font-black leading-tight tracking-[-0.04em]" style={{ color: NAVY }}>
            답변 구조는 안정적이지만,
            <br />
            시작 문장이 조금 깁니다.
          </h1>
          <p className="mt-3 text-sm leading-6" style={{ color: GRAY }}>
            첫 문장을 짧게 정리하면 면접관이 핵심을 더 빠르게 이해할 수 있습니다.
          </p>
        </div>

        <div className="space-y-3">
          {feedbacks.map((f) => (
            <div key={f.label} className="rounded-3xl bg-white p-4 shadow-sm">
              <div className="mb-2 flex items-center justify-between">
                <p className="font-black" style={{ color: NAVY }}>
                  {f.label}
                </p>
                <span className="rounded-full px-3 py-1 text-xs font-bold" style={{ background: "#E8FBF6", color: "#0AAE91" }}>
                  {f.value}
                </span>
              </div>
              <p className="text-sm leading-6" style={{ color: GRAY }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-3xl p-5" style={{ background: NAVY }}>
          <div className="flex items-center gap-3">
            <MessageSquare size={20} style={{ color: MINT }} />
            <p className="text-sm font-bold text-white">개선 문장</p>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            “저는 사용자의 문제를 관찰하고 개선한 경험을 통해, 실무에 필요한 실행력을 키웠습니다.”
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button onClick={restart} className="h-14 rounded-2xl bg-white font-bold shadow-sm" style={{ color: NAVY }}>
            <RotateCcw className="mr-2" size={18} />
            다시 연습
          </Button>
          <Button onClick={next} className="h-14 rounded-2xl font-bold" style={{ background: MINT, color: NAVY }}>
            <Save className="mr-2" size={18} />
            기록 저장
          </Button>
        </div>
      </div>
    </div>
  );
}

function Saved({ home }) {
  return (
    <div className="flex h-full flex-col justify-between p-7" style={{ background: LIGHT }}>
      <div />
      <div className="text-center">
        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full" style={{ background: MINT }}>
          <CheckCircle2 size={44} style={{ color: NAVY }} />
        </div>
        <h1 className="text-3xl font-black tracking-[-0.05em]" style={{ color: NAVY }}>
          PREP 기록이
          <br />
          저장되었습니다.
        </h1>
        <p className="mt-4 text-sm leading-6" style={{ color: GRAY }}>
          오늘의 리허설과 피드백은 다음 연습에서 다시 확인할 수 있습니다.
        </p>
      </div>
      <BottomButton onClick={home}>홈으로 돌아가기</BottomButton>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("splash");
  const idx = screens.indexOf(screen);
  const go = (nextScreen) => setScreen(nextScreen);
  const next = () => setScreen(screens[Math.min(idx + 1, screens.length - 1)]);
  const back = () => setScreen(screens[Math.max(idx - 1, 0)]);

  return (
    <PhoneFrame>
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.22 }}
          className="h-full"
        >
          {screen === "splash" && <Splash next={() => go("home")} />}
          {screen === "home" && <Home next={() => go("brief")} goSelect={() => go("select")} />}
          {screen === "select" && <Select next={() => go("brief")} back={() => go("home")} />}
          {screen === "brief" && <Brief next={() => go("camera")} back={() => go("home")} />}
          {screen === "camera" && <Camera next={() => go("analyzing")} back={() => go("brief")} />}
          {screen === "analyzing" && <Analyzing next={() => go("feedback")} />}
          {screen === "feedback" && <Feedback next={() => go("saved")} restart={() => go("camera")} back={() => go("brief")} />}
          {screen === "saved" && <Saved home={() => go("home")} />}
        </motion.div>
      </AnimatePresence>
    </PhoneFrame>
  );
}
