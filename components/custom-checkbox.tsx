'use client'

import { useState } from 'react'

interface CustomCheckboxProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  id?: string
}

export function CustomCheckbox({ checked, onCheckedChange, id }: CustomCheckboxProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  return (
    <button
      id={id}
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false)
        setIsPressed(false)
      }}
      onMouseDown={() => setIsPressed(true)}
      onMouseUp={() => setIsPressed(false)}
      className={`
        relative flex items-center justify-center
        w-[25px] h-[25px] rounded-[6px]
        transition-all duration-150
        ${
          checked
            ? isHovered
              ? 'bg-[#2469F6] border-[3px] border-[#2469F6]'
              : 'bg-[#5087F8]'
            : 'bg-white'
        }
        ${
          !checked && isPressed
            ? 'border border-[#BDBDBD] shadow-[0_0_0_3px_rgba(36,105,246,0.1)]'
            : !checked && isHovered
            ? 'border border-[#BDBDBD]'
            : !checked
            ? 'border border-[#CDCDCD]'
            : ''
        }
      `}
    >
      {/* Check icon */}
      <svg
        width="14"
        height="11"
        viewBox="0 0 14 11"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`
          transition-all duration-150
          ${
            checked
              ? 'opacity-100 text-white'
              : isPressed
              ? 'opacity-100 text-[#878787]'
              : isHovered
              ? 'opacity-100 text-[#E3E3E3]'
              : 'opacity-0 text-transparent'
          }
        `}
      >
        <path
          d="M1 5.5L5 9.5L13 1.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}
