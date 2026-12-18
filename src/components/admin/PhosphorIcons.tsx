import React from "react";

export interface PhosphorIconProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  className?: string;
}

// Phosphor ChartBar (Duotone) - Overview
export function ChartBarDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M216,40V216H40V40Z"
        opacity="0.15"
      />
      <rect
        x="80"
        y="112"
        width="32"
        height="96"
        rx="4"
        opacity="0.2"
      />
      <rect
        x="144"
        y="64"
        width="32"
        height="144"
        rx="4"
        opacity="0.2"
      />
      <line
        x1="224"
        y1="216"
        x2="32"
        y2="216"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <rect
        x="80"
        y="112"
        width="32"
        height="96"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <rect
        x="144"
        y="64"
        width="32"
        height="144"
        rx="4"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor Briefcase (Duotone) - Projects
export function BriefcaseDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M216,72H40a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V80A8,8,0,0,0,216,72Z"
        opacity="0.2"
      />
      <rect
        x="32"
        y="72"
        width="192"
        height="144"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M168,72V48a16,16,0,0,0-16-16H104A16,16,0,0,0,88,48V72"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <line
        x1="112"
        y1="112"
        x2="144"
        y2="112"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M32,120l80,24h32l80-24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor Lightning (Duotone) - Skills
export function LightningDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon
        points="160 16 64 136 128 136 96 240 192 120 128 120 160 16"
        opacity="0.2"
      />
      <polygon
        points="160 16 64 136 128 136 96 240 192 120 128 120 160 16"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor Hourglass (Duotone) - Experience
export function HourglassDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M60.6,80a96,96,0,0,1,134.8,0L128,128ZM195.4,176a96,96,0,0,1-134.8,0L128,128Z"
        opacity="0.2"
      />
      <line
        x1="48"
        y1="40"
        x2="208"
        y2="40"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <line
        x1="48"
        y1="216"
        x2="208"
        y2="216"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M184,216a72,72,0,0,1-56-26.7A72,72,0,0,1,72,216"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M72,40a72,72,0,0,1,56,26.7A72,72,0,0,1,184,40"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M60.6,80a96,96,0,0,0,0,96M195.4,176a96,96,0,0,0,0-96"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor Link (Duotone) - Social Links
export function LinkDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M136,120a32,32,0,0,1,45.3,0l32,32a32,32,0,0,1-45.3,45.3l-32-32A32,32,0,0,1,136,120Z"
        opacity="0.2"
      />
      <path
        d="M120,136a32,32,0,0,1-45.3,0l-32-32a32,32,0,0,1,45.3-45.3l32,32A32,32,0,0,1,120,136Z"
        opacity="0.2"
      />
      <path
        d="M136,120a32,32,0,0,1,45.3,0l32,32a32,32,0,0,1-45.3,45.3l-32-32A32,32,0,0,1,136,120"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M120,136a32,32,0,0,1-45.3,0l-32-32a32,32,0,0,1,45.3-45.3l32,32A32,32,0,0,1,120,136"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <line
        x1="104"
        y1="152"
        x2="152"
        y2="104"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor Image (Duotone) - Media Library
export function ImageDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Z"
        opacity="0.2"
      />
      <rect
        x="32"
        y="48"
        width="192"
        height="160"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <circle
        cx="92"
        cy="100"
        r="16"
        fill="currentColor"
      />
      <path
        d="M32,168l56.5-56.5a8,8,0,0,1,11.3,0L160,172l32.5-32.5a8,8,0,0,1,11.3,0L224,160"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor EnvelopeSimple (Duotone) - Messages
export function EnvelopeSimpleDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M216,56H40a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H216a8,8,0,0,0,8-8V64A8,8,0,0,0,216,56Z"
        opacity="0.2"
      />
      <rect
        x="32"
        y="56"
        width="192"
        height="144"
        rx="8"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M224,64l-96,72L32,64"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor GearSix (Duotone) - Settings
export function GearSixDuotone({ size = 20, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M128,80a48,48,0,1,0,48,48A48,48,0,0,0,128,80Z"
        opacity="0.2"
      />
      <circle
        cx="128"
        cy="128"
        r="40"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M128,32v24m0,144v24M32,128H56m144,0h24M60.3,60.3l17,17m101.4,101.4,17,17M60.3,195.7l17-17m101.4-101.4,17-17"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor SignOut (Duotone) - Logout
export function SignOutDuotone({ size = 16, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M174.1,86.1,216,128l-41.9,41.9A8,8,0,0,1,160,164.2V91.8A8,8,0,0,1,174.1,86.1Z"
        opacity="0.2"
      />
      <line
        x1="104"
        y1="128"
        x2="216"
        y2="128"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <polyline
        points="176 88 216 128 176 168"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M104,216H48a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h56"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor ArrowSquareOut (Duotone) - Live ↗
export function ArrowSquareOutDuotone({ size = 14, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <path
        d="M216,40H160a8,8,0,0,0-8,8v48a8,8,0,0,0,13.7,5.7L181.7,85.7,216,51.3V40Z"
        opacity="0.2"
      />
      <line
        x1="216"
        y1="40"
        x2="136"
        y2="120"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <polyline
        points="144 40 216 40 216 112"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <path
        d="M184,144v64a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8h64"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor CaretLeft (Duotone)
export function CaretLeftDuotone({ size = 18, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon points="160 208 80 128 160 48 160 208" opacity="0.2" />
      <polyline
        points="160 208 80 128 160 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor CaretRight (Duotone)
export function CaretRightDuotone({ size = 18, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon points="96 208 176 128 96 48 96 208" opacity="0.2" />
      <polyline
        points="96 208 176 128 96 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor CaretDoubleLeft (Duotone)
export function CaretDoubleLeftDuotone({ size = 18, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon points="200 208 120 128 200 48 200 208" opacity="0.2" />
      <polyline
        points="200 208 120 128 200 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <polyline
        points="120 208 40 128 120 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}

// Phosphor CaretDoubleRight (Duotone)
export function CaretDoubleRightDuotone({ size = 18, className = "", ...props }: PhosphorIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      {...props}
    >
      <polygon points="56 208 136 128 56 48 56 208" opacity="0.2" />
      <polyline
        points="56 208 136 128 56 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
      <polyline
        points="136 208 216 128 136 48"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="16"
      />
    </svg>
  );
}
