
export default function Welcome({ user, setUser, onStart }) {
  const templeNames = ["강남", "경주", "과천","광명","광주","구리","김포","남양","당진","대구","대전","동탄","부곡",
    "부천","부평","산서","서산","세종","수원","시화","시흥","아산","안산","안양","안중","양주","영등포","영종도","영통",
    "온양","용인","원주","율전","인제","인천","일산","장유","전원","전주평화","진위","진주","천안","충주","판교","평택",
    "포일","전주효자"];
  const temples = templeNames.map(name => `${name}성전`);
  const generations = [
  "기타",
  ...Array.from({ length: 23 }, (_, i) => {
    const gen = i + 15; 
    const birthYear = 1985 + i; 

    const yearLabel =
      birthYear >= 2000
        ? String(birthYear).slice(2) 
        : String(birthYear).slice(2);

    return `${gen}기 (${yearLabel}년생)`;
  }),
];
   const canStart = user.temple && user.generation && user.name.trim();

  return (
    <div className="stage">
      <div className="phoneShell">
        <div className="welcomeInner">
          <div className="eagleMark">🦅</div>

          <h2 className="welcomeTitle">독수리 의원에 오신 것을 환영합니다</h2>
          <p className="welcomeSub">말씀 처방을 위해 정보를 입력해주세요</p>

          <div className="field">
            <label className="label">성전</label>
            <select
              required
              value={user.temple}
              onChange={(e) => setUser({ ...user, temple: e.target.value })}
            >
              <option value="" disabled hidden>성전을 선택하세요</option>
              {temples.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="label">기수</label>
            <select
              required
              value={user.generation}
              onChange={(e) => setUser({ ...user, generation: e.target.value })}
            >
              <option value="" disabled hidden>기수를 선택하세요</option>
              {generations.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>

          <div className="field">
            <label className="label">이름</label>
            <input
              placeholder="이름을 입력하세요"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>

          <button
            className={`startBtn ${canStart ? "startBtn--on" : ""}`}
            disabled={!canStart}
            onClick={onStart}
          >
            시작하기
          </button>
        </div>
      </div>
    </div>
  );
}