interface LeafSpec {
  id: number;
  left: string;
  size: number;
  duration: string;
  delay: string;
  color: string;
  variant: 0 | 1 | 2;
  track: 'nf-leaf-a' | 'nf-leaf-b' | 'nf-leaf-c';
  mobileVisible: boolean;
}

const LEAF_SPECS: LeafSpec[] = [
  {
    id: 1,
    left: '4%',
    size: 46,
    duration: '22s',
    delay: '-3s',
    color: '#73AE92',
    variant: 0,
    track: 'nf-leaf-a',
    mobileVisible: true,
  },
  {
    id: 2,
    left: '13%',
    size: 34,
    duration: '27s',
    delay: '-13s',
    color: '#C2A46D',
    variant: 1,
    track: 'nf-leaf-b',
    mobileVisible: false,
  },
  {
    id: 3,
    left: '23%',
    size: 40,
    duration: '24s',
    delay: '-7s',
    color: '#596C67',
    variant: 2,
    track: 'nf-leaf-c',
    mobileVisible: true,
  },
  {
    id: 4,
    left: '34%',
    size: 32,
    duration: '29s',
    delay: '-18s',
    color: '#8CC4A8',
    variant: 1,
    track: 'nf-leaf-a',
    mobileVisible: false,
  },
  {
    id: 5,
    left: '44%',
    size: 44,
    duration: '25s',
    delay: '-11s',
    color: '#C2A46D',
    variant: 0,
    track: 'nf-leaf-b',
    mobileVisible: true,
  },
  {
    id: 6,
    left: '56%',
    size: 36,
    duration: '26s',
    delay: '-20s',
    color: '#6BA389',
    variant: 2,
    track: 'nf-leaf-c',
    mobileVisible: false,
  },
  {
    id: 7,
    left: '66%',
    size: 48,
    duration: '23s',
    delay: '-5s',
    color: '#596C67',
    variant: 0,
    track: 'nf-leaf-a',
    mobileVisible: true,
  },
  {
    id: 8,
    left: '76%',
    size: 34,
    duration: '28s',
    delay: '-15s',
    color: '#C2A46D',
    variant: 1,
    track: 'nf-leaf-b',
    mobileVisible: false,
  },
  {
    id: 9,
    left: '86%',
    size: 42,
    duration: '21s',
    delay: '-9s',
    color: '#7BB69A',
    variant: 2,
    track: 'nf-leaf-c',
    mobileVisible: true,
  },
  {
    id: 10,
    left: '93%',
    size: 30,
    duration: '26s',
    delay: '-17s',
    color: '#596C67',
    variant: 1,
    track: 'nf-leaf-a',
    mobileVisible: false,
  },
];

function BotanicalLeafVector({
  variant,
  color,
  size,
}: {
  variant: 0 | 1 | 2;
  color: string;
  size: number;
}) {
  if (variant === 1) {
    // Slender eucalyptus-inspired botanical leaf
    return (
      <svg
        width={size}
        height={Math.round(size * 1.4)}
        viewBox="0 0 40 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 3C10.5 14 7.5 30 19.5 49C31.5 30 29.5 14 20 3Z"
          fill={color}
          fillOpacity="0.55"
          stroke={color}
          strokeOpacity="0.82"
          strokeWidth="1.2"
        />
        <path
          d="M20 7V52M20 22L25 17M20 32L14.5 26.5"
          stroke={color}
          strokeOpacity="0.85"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 2) {
    // Asymmetric olive / botanical silhouette
    return (
      <svg
        width={size}
        height={Math.round(size * 1.2)}
        viewBox="0 0 44 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M37 6C17.5 8 7.5 21 8.5 39C27.5 39 37 26.5 37 6Z"
          fill={color}
          fillOpacity="0.48"
          stroke={color}
          strokeOpacity="0.8"
          strokeWidth="1.2"
        />
        <path
          d="M6.5 45C14.5 34.5 24.5 22 35 8.5"
          stroke={color}
          strokeOpacity="0.85"
          strokeWidth="1.05"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Signature NovaFace organic petal-leaf watermark
  return (
    <svg
      width={size}
      height={Math.round(size * 1.25)}
      viewBox="0 0 44 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M22 3C10.5 13 6 25.5 12.5 39C15.5 45 22 49.5 22 49.5C22 49.5 28.5 45 31.5 39C38 25.5 33.5 13 22 3Z"
        fill={color}
        fillOpacity="0.5"
        stroke={color}
        strokeOpacity="0.82"
        strokeWidth="1.2"
      />
      <path
        d="M22 9V48M22 21L28.5 15.5M22 29L15.5 23M22 36.5L27.5 31.5"
        stroke={color}
        strokeOpacity="0.8"
        strokeWidth="0.95"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BotanicalLeavesBackdrop() {
  return (
    <div
      aria-hidden="true"
      data-testid="botanical-leaves-backdrop"
      className="fixed inset-0 z-[1] overflow-hidden pointer-events-none select-none"
    >
      {LEAF_SPECS.map((leaf) => (
        <div
          key={leaf.id}
          style={{
            left: leaf.left,
            top: 0,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
          }}
          className={`absolute ${leaf.track} ${
            leaf.mobileVisible ? 'block' : 'hidden md:block'
          }`}
        >
          <BotanicalLeafVector
            variant={leaf.variant}
            color={leaf.color}
            size={leaf.size}
          />
        </div>
      ))}
    </div>
  );
}
