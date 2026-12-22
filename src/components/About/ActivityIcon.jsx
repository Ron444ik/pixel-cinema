// The thumbnail and the large illustration share the same artwork.
export function ActivityIcon({ name }) {
  return (
    <svg viewBox="0 0 120 120" strokeLinecap="round" aria-hidden="true" focusable="false">
      <use href={`#pixel-activity-${name}`} />
    </svg>
  )
}

export function ActivityDefinitions() {
  return (
    <svg width="0" height="0" className="activity-definitions" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="pixel-gold" x1=".2" x2=".65" y2="1">
          <stop stopColor="#fffbd2" />
          <stop offset=".12" stopColor="#ffeb65" />
          <stop offset=".44" stopColor="#ffd20b" />
          <stop offset=".8" stopColor="#f89a00" />
          <stop offset="1" stopColor="#ab5000" />
        </linearGradient>
        <linearGradient id="pixel-edge" x2=".95" y2=".15">
          <stop stopColor="#8f3a02" />
          <stop offset=".18" stopColor="#ffba1b" />
          <stop offset=".4" stopColor="#994601" />
          <stop offset=".72" stopColor="#723000" />
          <stop offset=".97" stopColor="#fe9f04" />
        </linearGradient>
        <linearGradient id="pixel-dark" x1=".2" x2=".7" y2="1">
          <stop stopColor="#63616a" />
          <stop offset=".32" stopColor="#302f34" />
          <stop offset=".73" stopColor="#141416" />
          <stop offset="1" stopColor="#050507" />
        </linearGradient>
        <radialGradient id="pixel-button" cx=".36" cy=".2" r=".8">
          <stop stopColor="#76737a" />
          <stop offset=".42" stopColor="#333238" />
          <stop offset="1" stopColor="#111114" />
        </radialGradient>
        <radialGradient id="pixel-lit" cx=".32" cy=".16" r=".92">
          <stop stopColor="#fffac6" />
          <stop offset=".32" stopColor="#ffe148" />
          <stop offset=".75" stopColor="#ffb400" />
          <stop offset="1" stopColor="#cb6500" />
        </radialGradient>
        <pattern id="pixel-mesh" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.3" fill="#5e2d00" />
        </pattern>
        <g id="pixel-activity-cinema" transform="translate(5 11) scale(.91)">
          <g transform="rotate(-8 60 60)">
            <rect x="14" y="46" width="92" height="60" rx="9" fill="url(#pixel-edge)" />
            <rect x="14" y="42" width="92" height="59" rx="8" fill="url(#pixel-gold)" stroke="#ffce47" />
            <rect x="19" y="55" width="82" height="41" rx="5" fill="url(#pixel-dark)" />
            <path d="M53 65L71 76 53 87Z" fill="url(#pixel-gold)" stroke="#fff099" strokeLinejoin="round" strokeWidth="2" />
            <path d="M14 43H106V58H14Z" fill="url(#pixel-dark)" />
            <path d="M26 43l10 14h13L39 43zm26 0 10 14h13L65 43zm26 0 10 14h13L91 43z" fill="url(#pixel-gold)" />
            <g transform="rotate(-15 14 42)">
              <rect x="14" y="26" width="94" height="17" rx="3" fill="url(#pixel-dark)" stroke="#8a7049" />
              <path d="M23 42l11-16h13L36 42zm25 0 11-16h13L61 42zm25 0 11-16h13L86 42z" fill="url(#pixel-gold)" />
              <path d="M17 26h88" stroke="#ffefae" strokeWidth="2" />
            </g>
            <path d="M13 36Q14 31 19 35L36 51Q40 57 34 58H14Z" fill="url(#pixel-lit)" />
            <circle cx="21" cy="47" r="3" fill="#392310" />
          </g>
        </g>
        <g id="pixel-activity-games">
          <g transform="rotate(-12 60 60)">
            <rect x="22" y="24" width="22" height="12" rx="5" fill="url(#pixel-dark)" stroke="#80735c" />
            <rect x="78" y="24" width="21" height="12" rx="5" fill="url(#pixel-dark)" stroke="#80735c" />
            <path d="M9 80C11 57 15 31 31 28Q41 26 49 31L74 31Q84 25 94 30C108 36 111 66 112 82C113 99 101 104 91 93L76 76H45L29 94C18 105 6 98 9 80Z" transform="translate(0 4)" fill="url(#pixel-edge)" stroke="#9e5605" />
            <path d="M9 80C11 57 15 31 31 28Q41 26 49 31L74 31Q84 25 94 30C108 36 111 66 112 82C113 99 101 104 91 93L76 76H45L29 94C18 105 6 98 9 80Z" fill="url(#pixel-lit)" stroke="#ffc435" strokeWidth=".75" />
            <path d="M13 64Q17 31 32 30Q39 29 46 32M80 31Q99 22 105 52" fill="none" stroke="#fff9bf" strokeWidth="1.5" />
            <path d="M32 66Q36 55 47 57L75 57Q88 57 90 72L103 96Q98 99 91 91L76 76H45L28 94Q23 99 17 96Z" fill="url(#pixel-dark)" />
            <rect x="45" y="32" width="31" height="19" rx="4" fill="#fff39c" />
            <rect x="45" y="31" width="31" height="19" rx="4" fill="url(#pixel-dark)" stroke="#181514" strokeWidth=".5" />
            <path d="M48 33H73" stroke="#777776" />
            <path d="M56 54H65" stroke="#784206" strokeWidth="2" />
            <path d="M28 40H35V47H42V54H35V61H28V54H21V47H28Z" stroke="#ffec8f" strokeWidth="2" transform="translate(0 1)" fill="none" />
            <path d="M28 40H35V47H42V54H35V61H28V54H21V47H28Z" stroke="#19171b" strokeLinejoin="round" strokeWidth="1.4" fill="url(#pixel-dark)" />
            <path d="M29 41h5M22 48h5M36 48h5" stroke="#868381" strokeWidth=".8" />
            <circle cx="89" cy="43" r="4.2" fill="#ffe988" />
            <circle cx="89" cy="42" r="4" fill="url(#pixel-button)" stroke="#171515" strokeWidth=".55" />
            <circle cx="89" cy="42" r="1.6" stroke="#ffd04a" strokeWidth=".65" fill="none" />
            <circle cx="81" cy="51" r="4.2" fill="#ffe988" />
            <circle cx="81" cy="50" r="4" fill="url(#pixel-button)" stroke="#171515" strokeWidth=".55" />
            <circle cx="81" cy="50" r="1.6" stroke="#ffd04a" strokeWidth=".65" fill="none" />
            <circle cx="97" cy="51" r="4.2" fill="#ffe988" />
            <circle cx="97" cy="50" r="4" fill="url(#pixel-button)" stroke="#171515" strokeWidth=".55" />
            <circle cx="97" cy="50" r="1.6" stroke="#ffd04a" strokeWidth=".65" fill="none" />
            <circle cx="89" cy="59" r="4.2" fill="#ffe988" />
            <circle cx="89" cy="58" r="4" fill="url(#pixel-button)" stroke="#171515" strokeWidth=".55" />
            <circle cx="89" cy="58" r="1.6" stroke="#ffd04a" strokeWidth=".65" fill="none" />
            <circle cx="46" cy="68" r="11" fill="#141213" stroke="#be7a11" />
            <circle cx="46" cy="66" r="9" fill="url(#pixel-button)" stroke="#050505" />
            <circle cx="46" cy="65" r="6.5" fill="url(#pixel-dark)" stroke="#666467" strokeWidth=".65" />
            <circle cx="75" cy="68" r="11" fill="#141213" stroke="#be7a11" />
            <circle cx="75" cy="66" r="9" fill="url(#pixel-button)" stroke="#050505" />
            <circle cx="75" cy="65" r="6.5" fill="url(#pixel-dark)" stroke="#666467" strokeWidth=".65" />
          </g>
        </g>
        <g id="pixel-activity-karaoke">
          <g transform="rotate(35 60 60)">
            <path d="M54 93V109H66V93" fill="url(#pixel-edge)" />
            <path d="M44 47L51 100Q60 104 69 100L76 47" fill="url(#pixel-dark)" stroke="#ce8307" strokeWidth="2" />
            <path d="M50 61L55 96" stroke="#ccc2a2" strokeWidth="2" />
            <rect x="57" y="64" width="7" height="15" rx="3" fill="url(#pixel-gold)" />
            <circle cx="60" cy="33" r="26" fill="url(#pixel-lit)" stroke="#ffec88" />
            <circle cx="60" cy="33" r="24" fill="url(#pixel-mesh)" />
            <rect x="32" y="30" width="56" height="7" rx="3" fill="url(#pixel-dark)" />
            <path d="M35 30H85M46 53Q59 59 74 53" stroke="#fff0a1" strokeWidth="2" fill="none" />
          </g>
        </g>
        <g id="pixel-activity-dice">
          <g transform="rotate(-9 60 60)" strokeLinejoin="round">
            <path d="M14 39L58 15L105 36L105 84L64 108L14 86Z" fill="url(#pixel-edge)" stroke="#c6770a" strokeWidth="4" />
            <path d="M14 39L58 15L105 36L63 61Z" fill="url(#pixel-gold)" stroke="#ffed85" strokeWidth="3" />
            <path d="M14 39L63 61L64 107L14 85Z" fill="url(#pixel-lit)" stroke="#ffd23d" strokeWidth="2" />
            <path d="M63 61L105 36L105 84L64 107Z" fill="url(#pixel-edge)" />
            <path d="M16 40L63 61L103 38M63 61V104" fill="none" stroke="#fff2a3" strokeWidth="2" />
            <ellipse cx="59" cy="37" rx="9" ry="5" fill="url(#pixel-dark)" />
            <ellipse cx="26" cy="56" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
            <ellipse cx="50" cy="67" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
            <ellipse cx="26" cy="78" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
            <ellipse cx="50" cy="89" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
            <ellipse cx="75" cy="67" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
            <ellipse cx="94" cy="76" rx="5" ry="6" fill="url(#pixel-dark)" stroke="#ffdf68" strokeWidth=".8" />
          </g>
        </g>
        <g id="pixel-activity-pizza">
          <g transform="rotate(23 60 60)">
            <path d="M15 34Q60 5 105 34L64 108Q60 112 56 108Z" fill="url(#pixel-edge)" />
            <path d="M15 31Q60 4 105 31L64 102Q60 106 56 102Z" fill="url(#pixel-gold)" stroke="#ffdc4a" strokeWidth="2" />
            <path d="M19 34Q60 9 101 34" fill="none" stroke="#a34505" strokeWidth="18" />
            <path d="M19 29Q60 4 101 29" fill="none" stroke="url(#pixel-lit)" strokeWidth="17" />
            <path d="M20 24Q60 1 98 24" stroke="#fff4b3" strokeWidth="3" fill="none" />
            <g fill="#a3370e" stroke="#ee6d17" strokeWidth="2">
              <circle cx="43" cy="48" r="9" />
              <circle cx="75" cy="46" r="9" />
              <circle cx="60" cy="75" r="9" />
            </g>
            <path d="M58 38l4 5M70 61l5-4M49 63l3 1" stroke="#5c3704" strokeWidth="4" />
          </g>
        </g>
        <g id="pixel-activity-party">
          <g transform="rotate(-10 60 60)">
            <path d="M60 41C9 37 23 -10 50 19L60 40C74 -6 113 19 83 34Z" fill="none" stroke="url(#pixel-gold)" strokeWidth="9" />
            <rect x="19" y="47" width="82" height="56" rx="6" fill="url(#pixel-edge)" />
            <rect x="19" y="44" width="82" height="54" rx="5" fill="url(#pixel-gold)" />
            <path d="M20 51H100V64H20Z" fill="#7b3703" opacity=".55" />
            <rect x="13" y="36" width="94" height="22" rx="4" fill="url(#pixel-lit)" stroke="#ffe789" />
            <path d="M50 36H70V103H50Z" fill="url(#pixel-dark)" />
            <path d="M16 38H47M73 38H102M22 66V93" stroke="#fff7b6" strokeWidth="2" />
            <path d="M50 58H70" stroke="#080808" strokeWidth="3" />
          </g>
        </g>
        <g id="pixel-activity-night">
          <path d="M67 12C29 50 66 89 105 68A47 47 0 1 1 67 12Z" fill="url(#pixel-edge)" transform="translate(0 5)" />
          <path d="M67 12C29 50 66 89 105 68A47 47 0 1 1 67 12Z" fill="url(#pixel-lit)" stroke="#ffe784" />
          <path d="M85 12l4 15 15 4-15 5-4 15-5-15-15-5 15-4Z" fill="url(#pixel-gold)" />
        </g>
        <g id="pixel-activity-team" fill="url(#pixel-lit)">
          <circle cx="82" cy="38" r="14" />
          <path d="M57 96V68Q84 42 103 70L107 91Z" />
          <path d="M10 95Q10 61 44 61T78 95Z" stroke="#45260b" strokeWidth="4" />
          <circle cx="44" cy="37" r="19" />
        </g>
      </defs>
    </svg>
  )
}
