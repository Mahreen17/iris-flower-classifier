export default function FloatingFlowers() {
  const flowers = ['🌸', '🌺', '🌼', '🍃', '🌷', '🍂'];
  const positions = [5, 15, 25, 35, 45, 55, 65, 75, 85, 95];
  const durations = [6, 7, 8, 9];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {positions.map((pos, i) => (
        <div
          key={i}
          className="absolute text-3xl animate-fall"
          style={{
            left: `${pos}%`,
            animationDuration: `${durations[i % durations.length]}s`,
            animationDelay: `${i * 0.5}s`,
          }}
        >
          {flowers[i % flowers.length]}
        </div>
      ))}
      <style>{`
        @keyframes fall {
          0% {
            transform: translateY(-50px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        .animate-fall {
          animation: fall linear infinite;
        }
      `}</style>
    </div>
  );
}
