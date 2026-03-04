export default function Logo({ className = "h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 120" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <g stroke="#284b7e" strokeWidth="10" strokeLinejoin="round">
        <path d="M 20 20 h 70 a 15 15 0 0 1 15 15 v 50 a 15 15 0 0 1 -15 15 h -40 l -20 20 v -20 h -10 a 15 15 0 0 1 -15 -15 v -50 a 15 15 0 0 1 15 -15 z" fill="white" />
      </g>
      <path d="M 30 53 h 18 v -18 h 14 v 18 h 18 v 14 h -18 v 18 h -14 v -18 h -18 z" fill="#b91c1c" />
      <text x="125" y="85" fontFamily="Arial, Helvetica, sans-serif" fontWeight="900" fontStyle="italic" fontSize="90" fill="#284b7e" letterSpacing="-4">ucm</text>
      <text x="130" y="110" fontFamily="Arial, Helvetica, sans-serif" fontWeight="700" fontStyle="italic" fontSize="18" fill="#284b7e">Unidad Coronaria Móvil</text>
    </svg>
  );
}
