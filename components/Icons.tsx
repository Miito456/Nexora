import type { SVGProps } from "react";

export function SoundOnIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <path d="M3.5 7.5H7L11.5 4V16L7 12.5H3.5V7.5Z" />
      <path d="M14.5 7.2C15.6 8.3 15.6 11.7 14.5 12.8" />
      <path d="M16.8 5.2C18.8 7.4 18.8 12.6 16.8 14.8" />
    </svg>
  );
}

export function SoundOffIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <path d="M3.5 7.5H7L11.5 4V16L7 12.5H3.5V7.5Z" />
      <path d="M14.5 8L18 12" />
      <path d="M18 8L14.5 12" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <path d="M3 6.5H17" />
      <path d="M3 13.5H17" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <path d="M5 5L15 15" />
      <path d="M15 5L5 15" />
    </svg>
  );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <circle cx="9" cy="9" r="5.5" />
      <path d="M13.2 13.2L17 17" />
    </svg>
  );
}

export function BellIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" {...props}>
      <path d="M5.5 13V8.5C5.5 6 7.5 4 10 4C12.5 4 14.5 6 14.5 8.5V13L16 14.5H4L5.5 13Z" />
      <path d="M8.5 16.5H11.5" />
    </svg>
  );
}
