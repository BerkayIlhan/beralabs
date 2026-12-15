// Three planes share the same projection. Keep the construction lines and the
// engraved faces in the same coordinate system as the step edges.
export function PricingArt() {
  return (
    <svg className="pricing-art" viewBox="0 0 680 460" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="tread" x1="0" x2="1" y1="0" y2="0.35">
          <stop stopColor="#fff3d9" stopOpacity=".78" />
          <stop offset=".06" stopColor="#ffba83" stopOpacity=".64" />
          <stop offset=".52" stopColor="#e97543" stopOpacity=".32" />
          <stop offset="1" stopColor="#ffc498" stopOpacity=".56" />
        </linearGradient>
        <linearGradient id="riser" x2="0" y2="1">
          <stop stopColor="#7f2f12" stopOpacity=".56" />
          <stop offset="1" stopColor="#200e0a" stopOpacity=".9" />
        </linearGradient>
        <linearGradient id="flank" x2="0" y2="1">
          <stop stopColor="#ff9352" stopOpacity=".48" />
          <stop offset=".4" stopColor="#882e16" stopOpacity=".36" />
          <stop offset="1" stopColor="#2b0d06" stopOpacity=".16" />
        </linearGradient>
        <pattern id="flutes" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M.5 0v4" stroke="#ffd1a4" strokeOpacity=".57" strokeWidth=".85" />
        </pattern>
        <radialGradient id="node-light">
          <stop stopColor="#fff6ca" />
          <stop offset=".18" stopColor="#ffc197" stopOpacity=".65" />
          <stop offset="1" stopColor="#ff6028" stopOpacity="0" />
        </radialGradient>
        <path id="registration" d="M-5 0H5M0 -5V5" stroke="#ffe0bd" />
      </defs>
      <g stroke="#ffcca7" strokeWidth=".8" opacity=".38">
        <path d="M-100 264L800 678M-100 181L800 595M-100 582L800 168M-100 416.4L800 2.4" />
        <path d="M242 0V500M62 0V500M602 0V500M422 0V500" strokeDasharray="3 7" />
        <path d="M-100 106H800M-100 361H800M-100 251H800" opacity=".36" />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${242 + 120 * i} ${361 - 103.2 * i})`}>
          <g stroke="#ffd9bc" opacity=".4" strokeWidth=".75">
            <path d="M-360 165.6L360 -165.6M-360 0L360 -331.2" />
            <path d="M-360 -165.6L460 211.6M0 -320V400" strokeDasharray="3 6" />
          </g>
          <g transform="matrix(1 -.46 0 1 0 0)">
            <rect
              width="120"
              height={60 + 48 * i}
              fill="url(#flank)"
              stroke="#ff995e"
              strokeOpacity=".36"
            />
            <rect width="120" height={60 + 48 * i} fill="url(#flutes)" opacity=".8" />
          </g>
          <g transform="matrix(-1 -.46 0 1 0 0)">
            <rect
              width="180"
              height={i ? 48 : 60}
              fill="url(#riser)"
              stroke="#ffc496"
              strokeOpacity=".56"
            />
            <rect width="180" height={i ? 48 : 60} fill="url(#flutes)" opacity=".24" />
          </g>
          <g transform="matrix(1 -.46 -1 -.46 0 0)">
            <rect width="120" height="180" fill="url(#tread)" stroke="#ffdfc4" strokeWidth="1.2" />
            <rect width="120" height="180" fill="url(#flutes)" opacity=".54" />
          </g>
          <path d="M-180 -82.8L0 0L120 -55.2M0 0v48" stroke="#ffe2c6" strokeWidth="1.4" />
          <path
            className="pricing-glint"
            d="M-180 -82.8L0 0L120 -55.2"
            stroke="#fff9dd"
            strokeWidth="2"
            pathLength="100"
          />
          <circle r="16" fill="url(#node-light)" />
          <use href="#registration" x="-180" y="-82.8" />
          <use href="#registration" x="120" y="-55.2" />
        </g>
      ))}
      <use href="#registration" x="242" y="421" />
      <use href="#registration" x="602" y="255.4" />
    </svg>
  );
}
