export default function VerseModal({ day, onClose }) {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="badge">{day}일</div>
        <div className="icon">📖</div>

        <p className="verse">
          .
        </p>

        <div className="source"></div>

        <button className="closeBtn" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}
