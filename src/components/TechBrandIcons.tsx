import type { SVGProps } from 'react';

export type TechIconKey =
  | 'react'
  | 'nodejs'
  | 'express'
  | 'mongodb'
  | 'javascript'
  | 'html5'
  | 'css3'
  | 'git'
  | 'github'
  | 'tailwind'
  | 'socketio'
  | 'vercel'
  | 'mongoose'
  | 'vscode'
  | 'restapi'
  | 'jwt'
  | 'mongodbatlas'
  | 'dsa'
  | 'oop'
  | 'leetcode'
  | 'hackerrank'
  | 'mern'
  | 'testing';

interface TechIconProps extends SVGProps<SVGSVGElement> {
  iconKey: TechIconKey;
}

export function TechBrandIcon({ iconKey, className = 'w-6 h-6', ...rest }: TechIconProps) {
  switch (iconKey) {
    case 'react':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="2.15" fill="#087EA4" />
          <g stroke="#087EA4" strokeWidth="1.3">
            <ellipse cx="12" cy="12" rx="10" ry="3.8" />
            <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
          </g>
        </svg>
      );

    case 'nodejs':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#3C873A"
            d="M12 1.85 2.75 7.2v9.6L12 22.15l9.25-5.35V7.2L12 1.85zm5.82 13.73c0 .44-.23.84-.62 1.06l-4.58 2.65a1.24 1.24 0 0 1-1.24 0L6.8 16.64a1.22 1.22 0 0 1-.62-1.06v-5.3c0-.44.23-.84.62-1.06l4.58-2.65c.38-.22.86-.22 1.24 0l4.58 2.65c.39.22.62.62.62 1.06v5.3z"
          />
          <path
            fill="#3C873A"
            d="M12 8.2c-2.06 0-3.25.95-3.25 2.34 0 1.44 1.08 1.98 3.04 2.25 1.38.19 1.72.46 1.72.88 0 .5-.46.84-1.38.84-1.18 0-1.66-.42-1.8-1.08H8.6c.14 1.54 1.25 2.48 3.53 2.48 2.13 0 3.35-.93 3.35-2.36 0-1.45-.97-2.05-3.13-2.34-1.3-.17-1.64-.4-1.64-.8 0-.42.36-.77 1.29-.77.96 0 1.39.32 1.54.9h1.7c-.15-1.45-1.24-2.3-3.24-2.3z"
          />
        </svg>
      );

    case 'express':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#302B27"
            d="M23.2 17.6h-1.6c-.45 0-.82-.19-1.08-.56l-2.6-3.7-2.6 3.7c-.26.37-.63.56-1.08.56h-1.56l3.48-4.88L12.88 8h1.56c.44 0 .8.18 1.06.54l2.42 3.45 2.41-3.45c.26-.36.62-.54 1.06-.54h1.54l-3.3 4.65 3.57 4.95zM11.6 12.64c0-2.96-2.05-4.96-4.96-4.96-3.03 0-5.24 2.24-5.24 5.26 0 3.08 2.15 5.14 5.29 5.14 2.18 0 3.92-.96 4.64-2.62h-1.67c-.56.86-1.6 1.37-2.92 1.37-2.07 0-3.54-1.25-3.68-3.3h8.5c.03-.31.04-.6.04-.89zm-8.5-.33c.24-1.92 1.6-3.34 3.54-3.34 1.94 0 3.24 1.35 3.35 3.34H3.1z"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#47A248"
            d="M12.37 2.02c-.2-.26-.54-.26-.74 0-.43.55-5.63 7.29-5.63 11.4 0 3.4 2.4 6.26 5.42 6.84v1.96c0 .27.22.48.49.48h.18c.27 0 .49-.21.49-.48v-1.96c3.02-.58 5.42-3.44 5.42-6.84 0-4.11-5.2-10.85-5.63-11.4z"
          />
          <path
            fill="#B8E0B4"
            d="M12 4.1v15.46c2.6-.52 4.68-3 4.68-6.06 0-3.35-3.82-8.33-4.68-9.4z"
            opacity="0.45"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <rect x="2" y="2" width="20" height="20" rx="2.5" fill="#F0DB4F" />
          <path
            fill="#302B27"
            d="M11.6 16.82c0 1.95-1.14 2.84-2.81 2.84-1.51 0-2.38-.78-2.83-1.72l1.54-.93c.3.53.57.97 1.22.97.62 0 1.01-.24 1.01-1.2v-6.48h1.87v6.52zm6.86.44c0 1.63-1.28 2.4-3.13 2.4-1.69 0-2.78-.81-3.31-1.86l1.54-.89c.41.66.93 1.15 1.85 1.15.78 0 1.27-.39 1.27-.92 0-.64-.5-.87-1.36-1.24l-.47-.2c-1.36-.58-2.26-1.31-2.26-2.84 0-1.41 1.07-2.49 2.75-2.49 1.19 0 2.05.41 2.67 1.5l-1.46.94c-.32-.58-.67-.81-1.21-.81-.55 0-.9.35-.9.81 0 .57.35.8 1.16 1.15l.47.2c1.6.69 2.39 1.38 2.39 3.11z"
          />
        </svg>
      );

    case 'html5':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path fill="#E34F26" d="M3.5 2.5h17l-1.55 17.34L12 21.8l-6.95-1.96L3.5 2.5z" />
          <path fill="#EF652A" d="M12 3.92v16.4l5.62-1.57L18.92 3.92H12z" />
          <path
            fill="#FFFFFF"
            d="M12 9.48H8.62l-.23-2.64H12V4.26H5.57l.69 7.82H12V9.48zm0 6.72-.02.01-2.87-.78-.18-2.06H6.34l.36 4.02 5.29 1.47h.01V16.2z"
          />
          <path
            fill="#EBEBEB"
            d="M11.99 9.48v2.6h3.15l-.3 3.33-2.85.77v2.67l5.28-1.46.71-7.91H11.99zm0-5.22v2.58h6.21l.23-2.58h-6.44z"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path fill="#1572B6" d="M3.5 2.5h17l-1.55 17.34L12 21.8l-6.95-1.96L3.5 2.5z" />
          <path fill="#33A9DC" d="M12 3.92v16.4l5.62-1.57L18.92 3.92H12z" />
          <path
            fill="#FFFFFF"
            d="M12 9.48H6.15l.23 2.6H12V9.48zm0-5.22H5.68l.23 2.58H12V4.26zm0 11.94-.02.01-2.87-.78-.18-2.06H6.34l.36 4.02 5.29 1.47h.01V16.2z"
          />
          <path
            fill="#EBEBEB"
            d="M11.99 9.48v2.6h3.15l-.3 3.33-2.85.77v2.67l5.28-1.46.71-7.91H11.99zm0-5.22v2.58h6.21l-.23-2.58h-6.44z"
          />
        </svg>
      );

    case 'git':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#F05032"
            d="M22.26 11.02 12.98 1.74a1.42 1.42 0 0 0-2 0L9.05 3.67l2.44 2.44a1.69 1.69 0 0 1 2.13 2.14l2.35 2.35a1.69 1.69 0 1 1-1.01 1l-2.2-2.2v5.77a1.69 1.69 0 1 1-1.39-.04V9.26a1.69 1.69 0 0 1-.92-2.22L8.04 4.63 1.74 10.94a1.42 1.42 0 0 0 0 2l9.28 9.28a1.42 1.42 0 0 0 2 0l9.24-9.2a1.42 1.42 0 0 0 0-2z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#302B27"
            d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1-.02-1.96-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z"
          />
        </svg>
      );

    case 'socketio':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="10" fill="none" stroke="#302B27" strokeWidth="1.9" />
          <path fill="#302B27" d="M13.5 6.4 8.2 12.6h3.7l-1.4 5 5.3-6.2h-3.7l1.4-5z" />
        </svg>
      );

    case 'vercel':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path fill="#302B27" d="M12 3.5 22 20.5H2L12 3.5z" />
        </svg>
      );

    case 'mongoose':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#880000" />
          <path
            fill="#FFFFFF"
            d="M6.2 16.8V7.2h2.05l3.75 5.45L15.75 7.2h2.05v9.6h-1.85V10.4l-3.35 4.8h-1.2l-3.35-4.8v6.4H6.2z"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#0065A9"
            d="M17.35 2.15 8.98 9.86 4.78 6.68 3 7.57v8.86l1.78.89 4.2-3.18 8.37 7.71L21 20.1V3.9l-3.65-1.75z"
          />
          <path
            fill="#007ACC"
            d="M17.35 2.15 8.98 9.86 4.78 6.68 3 7.57l5.3 4.43L3 16.43l1.78.89 4.2-3.18 8.37 7.71V2.15z"
          />
          <path
            fill="#1F9CF0"
            d="M21 3.9 17.35 2.15v19.7L21 20.1V3.9zm-4.95 5.45L11.6 12l4.45 2.65V9.35z"
          />
        </svg>
      );

    case 'restapi':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#2B5B84"
            d="M19.9 13.1c.04-.36.06-.73.06-1.1s-.02-.74-.06-1.1l2.06-1.6c.19-.15.24-.42.12-.63l-1.95-3.38a.49.49 0 0 0-.6-.21l-2.43.98a7.9 7.9 0 0 0-1.9-1.1l-.37-2.59a.49.49 0 0 0-.48-.42h-3.9a.49.49 0 0 0-.48.42l-.37 2.59a7.9 7.9 0 0 0-1.9 1.1l-2.43-.98a.49.49 0 0 0-.6.21L2.72 8.67a.49.49 0 0 0 .12.63l2.06 1.6c-.04.36-.06.73-.06 1.1s.02.74.06 1.1l-2.06 1.6a.49.49 0 0 0-.12.63l1.95 3.38c.12.21.38.3.6.21l2.43-.98c.58.45 1.22.82 1.9 1.1l.37 2.59c.04.24.24.42.48.42h3.9c.24 0 .44-.18.48-.42l.37-2.59c.68-.28 1.32-.65 1.9-1.1l2.43.98c.22.09.48 0 .6-.21l1.95-3.38a.49.49 0 0 0-.12-.63l-2.06-1.6z"
          />
          <circle cx="12" cy="12" r="5.35" fill="#1F4A6E" />
          <text
            x="12"
            y="13.85"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="5.4"
            fontWeight="700"
            fontFamily="DM Sans, sans-serif"
            letterSpacing="0.2"
          >
            API
          </text>
        </svg>
      );

    case 'jwt':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <circle cx="12" cy="12" r="10.2" fill="#1B1918" />
          <path fill="#FFFFFF" d="M11.2 3.6h1.6v5.2l-1.6.55V3.6z" />
          <path fill="#FFFFFF" d="M11.2 15.2l1.6-.55v5.75h-1.6V15.2z" />
          <path fill="#D63AFF" d="M18.9 7.1l.8 1.38-4.5 2.6-.82-1.38 4.52-2.6z" />
          <path fill="#00F2E6" d="M8.8 12.9l.82 1.38-4.52 2.6-.8-1.38 4.5-2.6z" />
          <path fill="#00B9F1" d="M19.7 15.5l-.8 1.38-4.52-2.6.82-1.38 4.5 2.6z" />
          <path fill="#FB015B" d="M9.62 9.7l-.82 1.38-4.5-2.6.8-1.38 4.52 2.6z" />
        </svg>
      );

    case 'mongodbatlas':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#00684A"
            d="M17.85 18.6H6.5a4.35 4.35 0 0 1-.46-8.67A5.65 5.65 0 0 1 17.07 8.4a4.6 4.6 0 0 1 .78 10.2z"
          />
          <path
            fill="#00ED64"
            d="M12.22 7.25c-.12-.16-.32-.16-.44 0-.31.39-3.15 4.13-3.15 6.46 0 1.9 1.32 3.52 3.04 3.9v1.18c0 .15.12.27.27.27h.12c.15 0 .27-.12.27-.27v-1.18c1.72-.38 3.04-2 3.04-3.9 0-2.33-2.84-6.07-3.15-6.46z"
          />
          <path
            fill="#00684A"
            d="M12 8.7v8.75"
            stroke="#00684A"
            strokeWidth="0.65"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'dsa':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path
            d="M8.5 7.2 3.3 12l5.2 4.8"
            stroke="#24528A"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 7.2 20.7 12l-5.2 4.8"
            stroke="#24528A"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.8 5.2 10.2 18.8"
            stroke="#24528A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'oop':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path
            d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8z"
            stroke="#6B4C35"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M4 7.4 12 12l8-4.6M12 12v9.2"
            stroke="#6B4C35"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'leetcode':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path
            d="M15.6 18.2a6.4 6.4 0 0 1-8.95-.43 6.3 6.3 0 0 1 .16-8.98l4.94-4.8a1.4 1.4 0 0 1 1.98 1.98l-4.94 4.8a3.5 3.5 0 0 0-.1 4.98 3.6 3.6 0 0 0 5.02.25l1.15-1.1"
            stroke="#FFA116"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M13.1 6.75 16.75 3.2"
            stroke="#302B27"
            strokeWidth="2.35"
            strokeLinecap="round"
          />
          <path
            d="M11.6 13.4h7.8"
            stroke="#A59B92"
            strokeWidth="2.35"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'hackerrank':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...rest}>
          <path
            fill="#1BA94C"
            d="M12 1.8 20.9 6.95v10.1L12 22.2 3.1 17.05V6.95L12 1.8z"
          />
          <path
            fill="#FFFFFF"
            d="M8.1 7.2h2.05v3.85h3.7V7.2h2.05v9.6h-2.05v-3.95h-3.7v3.95H8.1V7.2z"
          />
        </svg>
      );

    case 'mern':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path
            d="M12 3 3.5 7.4 12 11.8l8.5-4.4L12 3z"
            fill="#087EA4"
          />
          <path
            d="m3.5 12 8.5 4.4 8.5-4.4"
            stroke="#806B5B"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m3.5 16.5 8.5 4.4 8.5-4.4"
            stroke="#47A248"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'testing':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true" {...rest}>
          <path
            d="M12 2.5 4.5 5.8v5.6c0 4.9 3.2 9.4 7.5 10.6 4.3-1.2 7.5-5.7 7.5-10.6V5.8L12 2.5z"
            fill="#3C873A"
          />
          <path
            d="m8.7 12.1 2.2 2.2 4.4-4.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
