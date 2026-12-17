// Original illustrations for the local preview. Sandbox listings use the seller's photos.
export default function PreviewArt({ id }: { id: string }) {
  return <svg viewBox="0 0 480 320" aria-hidden="true">
    {id === "mug" ? <>
      <rect width="480" height="320" fill="#efad77" />
      <circle cx="262" cy="151" r="123" fill="#ffd195"/>
      <ellipse cx="254" cy="277" rx="99" ry="11" fill="#c57551"/>
      <g transform="rotate(-12 240 160)">
        <path d="M162 72h156l-17 189q-3 16-61 16t-61-16Z" fill="#174c48" />
        <path d="M162 72h30l9 201q-24-3-23-15Z" fill="#31645a" />
        <path d="M295 75h23l-17 186q-2 6-19 11Z" fill="#113f3b" />
        <rect x="155" y="55" width="170" height="36" rx="10" fill="#17332f" />
        <ellipse cx="240" cy="56" rx="82" ry="8" fill="#335750"/>
        <rect x="186" y="41" width="88" height="14" rx="5" fill="#17332f"/>
        <path d="M159 78h163" stroke="#427768" strokeWidth="4"/>
        <g transform="translate(244 172)">
          {Array.from({ length: 12 }, (_, i) =>
            <path key={i} transform={"rotate(" + i*30 + ")"} d="M0-22V-34" stroke="#f7c77c" strokeWidth="5"/>)}
          <circle r="14" fill="#f7c77c" />
        </g>
      </g>
    </> : <>
      <rect width="480" height="320" fill="#a8c9be" />
      <g transform="rotate(9 240 160)">
        <rect x="94" y="78" width="318" height="196" rx="16" fill="#78a399" />
        <clipPath id="daytrail-card"><rect x="80" y="62" width="318" height="196" rx="16" /></clipPath>
        <g clipPath="url(#daytrail-card)">
          <rect x="80" y="62" width="318" height="196" fill="#f9dca8" />
          <circle cx="275" cy="140" r="52" fill="#eb6c40" />
          <path d="M75 173l60-46 37 24 30-26 85 68 62-63 60 34v98H75Z" fill="#7d9c85" />
          <path d="M75 202l76-43 58 38 98-47 104 45v67H75Z" fill="#2e7064" />
          <path d="M75 177q77 21 172 40t158-24v75H75Z" fill="#163f3b" />
          <path d="M261 206q-75 12-42 19t58 39h58q-9-30-93-39-26-5 19-19" fill="#f9dca8" />
        </g>
      </g>
    </>}
  </svg>
}
