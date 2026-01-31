export default function Prescription({ user, day, onBack }) {
  return (
    <div className="stage">
      <div className="phoneShell">
        <div className="welcomeInner">
          <button className="backBtn" onClick={onBack}>← 뒤로</button>

          <div className="eagleMark">🦅</div>
          <h2 className="welcomeTitle">{day}일 처방</h2>
          <p className="welcomeSub">
            {user.temple} · {user.generation} · {user.name}
          </p>

          <div className="rxCard">
            <div className="rxLabel">오늘의 말씀</div>
            <div className="rxBody">여기에 말씀/문구가 들어가요</div>
          </div>

          <div className="rxCard">
            <div className="rxLabel">메모</div>
            <textarea className="rxTextarea" placeholder="적어보세요" />
          </div>

          <button className="startBtn startBtn--on">저장하기</button>
        </div>
      </div>
    </div>
  );
}
