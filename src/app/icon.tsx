import { ImageResponse } from 'next/og';

// Route segment config
export const runtime = 'edge';

// Image metadata
export const alt = 'ADAM Icon';
export const size = {
  width: 32,
  height: 32,
};
export const contentType = 'image/png';

// Image generation
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        fontSize: 24,
        background: '#136aec', // Use the primary blue color
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        borderRadius: '20%', // Slight rounding for a modern feel
      }}
    >
      {/** biome-ignore lint/a11y/noSvgWithoutTitle: <This is just a favicon> */}
      <svg
        width="24"
        height="24"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Watch Case - Centered & Enlarged */}
        <circle
          cx="100"
          cy="100"
          r="80"
          stroke="currentColor"
          strokeWidth="14"
          strokeOpacity="0.2"
        />
        <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="8" />

        {/* Ticks */}
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <line
            key={deg}
            x1="100"
            y1="35"
            x2="100"
            y2="48"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
            transform={`rotate(${deg} 100 100)`}
            strokeOpacity="0.5"
          />
        ))}

        {/* Hands (Static at a dynamic angle) */}
        <g transform="rotate(-45 100 100)">
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="55"
            stroke="currentColor"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <line
            x1="100"
            y1="100"
            x2="150"
            y2="100"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>

        {/* Center Pin */}
        <circle cx="100" cy="100" r="10" fill="currentColor" />
      </svg>
    </div>,
    // ImageResponse options
    {
      ...size,
    },
  );
}
