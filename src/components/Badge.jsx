const tones = {
  PENDING: "wait",
  OPEN: "wait",
  MEDIUM: "wait",
  CONFIRMED: "good",
  IN_PROGRESS: "good",
  HIGH: "alert",
};

export default function Badge({ value, labels }) {
  return (
    <span className={`badge badge--${tones[value] ?? "neutral"}`}>{labels[value]}</span>
  );
}
