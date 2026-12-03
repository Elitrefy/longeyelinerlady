// Soft drifting hearts behind every page. Positions are fixed so server and browser agree.
const PETALS = [
  { left: "6%", size: 18, delay: "0s", duration: "16s" },
  { left: "18%", size: 12, delay: "4s", duration: "19s" },
  { left: "31%", size: 22, delay: "8s", duration: "22s" },
  { left: "47%", size: 14, delay: "2s", duration: "18s" },
  { left: "62%", size: 20, delay: "10s", duration: "21s" },
  { left: "76%", size: 12, delay: "6s", duration: "17s" },
  { left: "90%", size: 18, delay: "12s", duration: "20s" },
];

export function Petals() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      {PETALS.map((p) => (
        <svg
          key={p.left}
          viewBox="0 0 24 24"
          className="petal absolute -bottom-10 fill-primary/25"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <path d="M12 21s-7.5-4.6-10-9.3C.3 8.3 2 4 6 4c2.2 0 3.8 1.2 6 3.500C14.2 5.2 15.8 4 18 4c4 0 5.7 4.3 4 7.700C19.5 16.4 12 21 12 21z" />
        </svg>
      ))}
    </div>
  );
}
