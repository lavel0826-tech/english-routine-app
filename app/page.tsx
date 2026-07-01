"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [day, setDay] = useState(0);
  const [step, setStep] = useState(0);
  const [checked, setChecked] = useState(false);

  const lessons = [
    {
      day: 1,
      title: "t의 법칙",
      steps: [
        "t의 법칙 설명을 소리 내어 3번 읽으세요.",
        "act, collect, direct의 공통점은? 모두 -t로 끝나고 동사입니다.",
        "-ion은 명사, -ive는 형용사, -ly는 부사, -or는 사람을 뜻합니다.",
        "act → action → active → actively → actor 를 3번 읽으세요.",
        "collect → collection → collective → collectively → collector",
        "책을 덮고 뜻을 말해보세요. collect, collection, collective, collector",
      ],
    },
    {
      day: 2,
      title: "lect = 고르다",
      steps: [
        "lect는 '고르다'라는 뜻입니다. 설명을 3번 읽으세요.",
        "collect, select, elect의 공통점은? 모두 lect가 들어갑니다.",
        "collect = 모으다, select = 선택하다, elect = 선출하다",
        "collection, selection, election을 3번 읽으세요.",
        "collector, selective, elected를 소리 내어 읽으세요.",
        "책을 덮고 lect가 들어간 단어 3개를 말해보세요.",
      ],
    },
    {
      day: 3,
      title: "act = 행동하다",
      steps: [
        "act는 '행동하다'라는 뜻입니다. 설명을 3번 읽으세요.",
        "action, active, activity의 공통점을 찾으세요.",
        "act + ion = action, act + ive = active",
        "action → active → activity → actor 를 3번 읽으세요.",
        "act가 들어간 예문을 2개 읽으세요.",
        "책을 덮고 action, active, actor의 뜻을 말하세요.",
      ],
    },
  ];

  useEffect(() => {
    const saved = localStorage.getItem("english-routine-progress");
    if (saved) {
      const data = JSON.parse(saved);
      setDay(data.day ?? 0);
      setStep(data.step ?? 0);
      setChecked(data.checked ?? false);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "english-routine-progress",
      JSON.stringify({ day, step, checked })
    );
  }, [day, step, checked]);

  const currentLesson = lessons[day];
  const totalSteps = lessons.length * currentLesson.steps.length;
  const completedSteps =
    day * currentLesson.steps.length + step + (checked ? 1 : 0);
  const progress = Math.round((completedSteps / totalSteps) * 100);

  const nextStep = () => {
    setChecked(false);
    if (step < currentLesson.steps.length - 1) {
      setStep(step + 1);
    } else if (day < lessons.length - 1) {
      setDay(day + 1);
      setStep(0);
    } else {
      alert("🎉 모든 루틴을 완료했습니다!");
    }
  };

  const prevStep = () => {
    setChecked(false);
    if (step > 0) {
      setStep(step - 1);
    } else if (day > 0) {
      setDay(day - 1);
      setStep(lessons[day - 1].steps.length - 1);
    }
  };

  const resetProgress = () => {
    localStorage.removeItem("english-routine-progress");
    setDay(0);
    setStep(0);
    setChecked(false);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        backgroundColor: "#f4f8ff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "sans-serif",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "680px",
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "35px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.12)",
        }}
      >
        <h1 style={{ color: "#2563eb", fontSize: "38px" }}>
          📘 영어 패턴 루틴
        </h1>

        <p style={{ fontSize: "22px", marginTop: "10px" }}>
          Day {currentLesson.day} : {currentLesson.title}
        </p>

        <hr style={{ margin: "25px 0" }} />

        <p style={{ fontSize: "16px", color: "#666" }}>진행률 {progress}%</p>

        <div
          style={{
            width: "100%",
            height: "14px",
            backgroundColor: "#e5e7eb",
            borderRadius: "999px",
            overflow: "hidden",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              width: `${progress}%`,
              height: "100%",
              backgroundColor: "#2563eb",
            }}
          />
        </div>

        <h2 style={{ fontSize: "28px" }}>STEP {step + 1}</h2>

        <p style={{ fontSize: "22px", lineHeight: "1.7", marginTop: "20px" }}>
          {currentLesson.steps[step]}
        </p>

        <label style={{ display: "block", marginTop: "25px", fontSize: "20px" }}>
          <input
            type="checkbox"
            checked={checked}
            onChange={() => setChecked(!checked)}
          />{" "}
          이 단계 완료
        </label>

        {checked && (
          <p style={{ color: "#16a34a", fontSize: "20px", marginTop: "15px" }}>
            ✅ 저장되었습니다.
          </p>
        )}

        <div style={{ marginTop: "35px", display: "flex", gap: "12px" }}>
          <button onClick={prevStep}>이전</button>
          <button onClick={nextStep}>다음</button>
          <button onClick={resetProgress}>처음부터</button>
        </div>

        <p style={{ marginTop: "20px", color: "#666" }}>
          Day {day + 1} / {lessons.length} · Step {step + 1} /{" "}
          {currentLesson.steps.length}
        </p>
      </div>
    </main>
  );
}