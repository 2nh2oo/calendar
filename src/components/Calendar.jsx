import { useEffect, useState } from "react";
import Pill from "./Pill.jsx";
const DOW = ["S", "M", "T", "W", "T", "F", "S"];

function getKoreaDay() {
  const parts = new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const day = Number(parts.find(p => p.type === "day")?.value || "1");
  return day;
}

export default function Calendar({ user }) {
  const [openDay, setOpenDay] = useState(1); // 테스트 (2월 1일로 가정)
  //const [openDay, setOpenDay] = useState(() => Math.min(getKoreaDay(), 28));

  useEffect(() => {
    const t = setInterval(() => {
      setOpenDay(Math.min(getKoreaDay(), 28));
    }, 60 * 1000);
    return () => clearInterval(t);
  }, []);

  // 33기 (03년생) -> 33기만 표시
  const genOnly = ((user?.generation || "").split("기")[0] || "") + "기";

  return (
    <div className="stage">
      <div className="phoneShell">
        <div className="calInner">
          <div className="calTop">
            <div className="calEagle">🦅</div>
            <h1 className="calTitle">독수리 의원</h1>
            <p className="calSub">✨ 하루 한 말씀, 독수리처럼 날아오르기 ✨</p>
            <p className="calUser">
              {user.temple} {genOnly} {user.name}
            </p>
          </div>
            <div className="dowRow">
  {DOW.map((d, i) => (
    <div key={i} className="dow">{d}</div>
  ))}
</div>

          <div className="pillGrid">
            {Array.from({ length: 28 }, (_, i) => i + 1).map((day) => (
              <Pill
                key={day}
                day={day}
                isOpen={day === openDay}   
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
