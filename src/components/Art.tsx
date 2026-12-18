export default function Art() {
  return (
    <svg aria-hidden="true" className="art" viewBox="0 0 600 510">
      <defs>
        <pattern id="dots" width="19" height="19" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#719adb" opacity=".32" />
        </pattern>
        <linearGradient id="ice" x2=".65" y2="1">
          <stop stopColor="#d7ebff" />
          <stop offset=".55" stopColor="white" />
          <stop offset="1" stopColor="#e7f2ff" />
        </linearGradient>
        {[
          ["#92bcff", "#3374f7", "#1040ca"],
          ["#7df5eb", "#0fbeb8", "#007996"],
          ["#fff", "#cbe4ff", "#8cbafa"],
        ].map((colors, i) => (
          <linearGradient key={i} id={"edge" + i}>
            <stop stopColor={colors[1]} />
            <stop offset=".06" stopColor={colors[0]} />
            <stop offset=".17" stopColor={colors[1]} />
            <stop offset=".46" stopColor={colors[1]} />
            <stop offset=".5" stopColor={colors[0]} />
            <stop offset=".56" stopColor={colors[2]} />
            <stop offset=".94" stopColor={colors[2]} />
            <stop offset="1" stopColor={colors[0]} />
          </linearGradient>
        ))}
        <path
          id="tile"
          d="M-175 -14L-25 -99Q0 -113 25 -99L175 -14Q200 0 175 14L25 99Q0 113 -25 99L-175 14Q-200 0 -175 -14Z"
        />
        <filter id="blur" x="-50%" width="200%" y="-90%" height="300%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>
      <path fill="url(#dots)" d="M0 0H600V510H0Z" />
      {[1, -1].map((s) => (
        <g key={s} transform={s === 1 ? "" : "translate(600) scale(-1 1)"}>
          {[
            [15, 125],
            [64, 105],
            [152, 65],
            [19, 332],
            [73, 385],
            [149, 448],
            [36, 239],
          ].map(([x, y], i) => (
            <g key={i} stroke={i % 3 ? "#71a5f4" : "#34bcb8"}>
              <path
                d={`M${x} ${y}l76 ${i < 3 ? 44 : -44}h48l120 ${i < 3 ? 69 : -69}`}
                fill="none"
                opacity=".65"
              />
              <circle cx={x} cy={y} r="7" fill="white" strokeWidth="2" />
              <circle
                cx={x}
                cy={y}
                r="3"
                fill="currentColor"
                className="text-blue-500"
              />
            </g>
          ))}
        </g>
      ))}
      {[329, 251, 173].map((y, i) => (
        <g key={y} transform={"translate(300 " + y + ")"}>
          <use
            href="#tile"
            y="43"
            fill="#164cbe"
            opacity=".42"
            filter="url(#blur)"
          />
          {Array.from({ length: 27 }, (_, j) => (
            <use key={j} href="#tile" y={27 - j} fill={"url(#edge" + i + ")"} />
          ))}
          <use
            href="#tile"
            fill={["#508aff", "#66e8df", "url(#ice)"][i]}
            stroke="white"
            strokeWidth="2"
          />
          <use
            href="#tile"
            transform="scale(.94)"
            fill="none"
            stroke="white"
            opacity=".55"
          />
        </g>
      ))}
      <image
        href="/brand/company-symbol.svg"
        width="128"
        height="128"
        transform="translate(300 173) matrix(1.08 .61 -1.08 .61 0 0) translate(-64 -64)"
      />
    </svg>
  );
}
