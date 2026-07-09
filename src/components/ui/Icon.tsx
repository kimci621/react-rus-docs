interface IconProps {
  name:
    | 'check'
    | 'circle'
    | 'chevron-right'
    | 'chevron-down'
    | 'arrow-left'
    | 'arrow-right'
    | 'reset'
    | 'bug'
    | 'lightbulb';
  size?: number;
  className?: string;
}

const icons: Record<string, string> = {
  check: 'M5 13l4 4L19 7',
  circle: 'M12 2a10 10 0 100 20 10 10 0 000-20z',
  'chevron-right': 'M9 18l6-6-6-6',
  'chevron-down': 'M6 9l6 6 6-6',
  'arrow-left': 'M19 12H5m7-7l-7 7 7 7',
  'arrow-right': 'M5 12h14m-7-7l7 7-7 7',
  reset:
    'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  bug: 'M12 12.75c1.148 0 2.25.25 3.178.659.414.183.872.061 1.059-.309a.75.75 0 00-.306-1.06C15.25 11.687 13.688 11.25 12 11.25c-1.688 0-3.25.437-3.931.79a.75.75 0 10.627 1.363C9.39 13 10.852 12.75 12 12.75zm0 0V9m0 0a6.01 6.01 0 001.5-.189M12 9a6.01 6.01 0 00-1.5-.189',
  lightbulb:
    'M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 0a12.06 12.06 0 00-4.5 0',
};

export function Icon({ name, size = 20, className = '' }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={icons[name]} />
    </svg>
  );
}
