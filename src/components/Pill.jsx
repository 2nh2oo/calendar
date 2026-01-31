export default function Pill({ day, onOpen }) {
  const palette = [
    ["#F6D76B", "#DFA23C"],
    ["#F2A9A9", "#D44B4B"],
    ["#9FC0FF", "#3C64F4"],
    ["#A7E9B2", "#44B85A"],
    ["#C7B5FF", "#6D4CF4"],
    ["#F5C18D", "#E07A2E"],
    ["#F2A7E5", "#C94AA6"],
  ];
  const [p1, p2] = palette[(day - 1) % 7];

  return (
    <div className="dayCell">
      <span className="cutTop" />
      <span className="cutBottom" />

      <div className="dayNum">{day}</div>

      <div className="pillCapsule" style={{ "--p1": p1, "--p2": p2, "--tilt": "-10deg" }}>
        <span className="capLeft" />
        <span className="capRight" />
      </div>
    </div>
  );
}
