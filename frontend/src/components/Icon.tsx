import React from 'react'

type Props = {
  name: string
  className?: string
  size?: number
}

const Icon: React.FC<Props> = ({ name, className = '', size = 18 }) => {
  const common = { width: size, height: size, fill: 'none', viewBox: '0 0 24 24', strokeWidth: 1.5, stroke: 'currentColor' }

  switch (name) {
    case 'gauge':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10 10 0 1112 22v-2.5" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 13l5-3 2 2" />
        </svg>
      )

    case 'building':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-8a2 2 0 012-2h14v10" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21V9a2 2 0 012-2h6a2 2 0 012 2v12" />
        </svg>
      )

    case 'userGraduate':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14v7" />
        </svg>
      )

    case 'user':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <circle cx="12" cy="7" r="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'people':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 21v-2a4 4 0 00-3-3.87" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21v-2a4 4 0 013-3.87" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 7a4 4 0 100-8 4 4 0 000 8z" />
        </svg>
      )

    case 'external':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 5l7 7M13 5h6M13 5v6" />
        </svg>
      )

    case 'download':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v10m0 0l4-4m-4 4l-4-4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21H3" />
        </svg>
      )

    case 'search':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 19a8 8 0 100-16 8 8 0 000 16z" />
        </svg>
      )

    case 'list':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
        </svg>
      )

    case 'calendar':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="2" ry="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M16 3v4M8 3v4" />
        </svg>
      )

    case 'checkCircle':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
          <circle cx="12" cy="12" r="9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    case 'chevRight':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      )

    case 'menu':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      )

    case 'money':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-10v10" />
        </svg>
      )

    case 'book':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h12v14H5a2 2 0 01-2-2V5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h8" />
        </svg>
      )

    case 'flag':
      return (
        <svg {...common} className={className} xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v18" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-6 4 6 4V7z" />
        </svg>
      )

    default:
      return <svg {...common} className={className} />
  }
}

export default Icon
