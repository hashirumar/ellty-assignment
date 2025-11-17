'use client'

import { useState } from 'react'
import { CustomCheckbox } from './custom-checkbox'

export function PageSelectorCard() {
  const [allPagesChecked, setAllPagesChecked] = useState(false)
  const [pages, setPages] = useState([
    { id: 1, name: 'Page 1', checked: false },
    { id: 2, name: 'Page 2', checked: false },
    { id: 3, name: 'Page 3', checked: false },
    { id: 4, name: 'Page 4', checked: false },
  ])

  const [buttonHovered, setButtonHovered] = useState(false)
  const [buttonPressed, setButtonPressed] = useState(false)

  // Handle "All pages" checkbox toggle
  const handleAllPagesChange = (checked: boolean) => {
    setAllPagesChecked(checked)
    setPages(pages.map(page => ({ ...page, checked })))
  }

  // Handle individual page checkbox toggle
  const handlePageChange = (pageId: number, checked: boolean) => {
    const updatedPages = pages.map(page =>
      page.id === pageId ? { ...page, checked } : page
    )
    setPages(updatedPages)
    
    // Update "All pages" checkbox based on individual selections
    setAllPagesChecked(updatedPages.every(page => page.checked))
  }

  return (
    <div
      className="w-[370px] h-[326px] bg-white rounded-lg border border-[#EEEEEE] py-[10px]"
      style={{
        boxShadow: '0px 0px 4px 0px rgba(20, 20, 20, 0.1), 0px 8px 15px 0px rgba(20, 20, 20, 0.12)',
      }}
    >
      {/* All pages row */}
      <div className="w-full h-[42px] px-[22px] pr-[15px] py-[8px] flex items-center justify-between">
        <label
          htmlFor="all-pages"
          className="font-[family-name:var(--font-montserrat)] text-[14px] text-[#1F2128] cursor-pointer"
        >
          All pages
        </label>
        <CustomCheckbox
          id="all-pages"
          checked={allPagesChecked}
          onCheckedChange={handleAllPagesChange}
        />
      </div>

      {/* Divider */}
      <div className="w-full h-[1px] px-[15px] py-[10px] flex items-center">
        <div className="w-full h-[0.7px] bg-[#CDCDCD]" />
      </div>

      {/* Individual page rows */}
      {pages.map((page) => (
        <div
          key={page.id}
          className="w-full h-[42px] px-[22px] pr-[15px] py-[8px] flex items-center justify-between"
        >
          <label
            htmlFor={`page-${page.id}`}
            className="font-[family-name:var(--font-montserrat)] text-[14px] text-[#1F2128] cursor-pointer"
          >
            {page.name}
          </label>
          <CustomCheckbox
            id={`page-${page.id}`}
            checked={page.checked}
            onCheckedChange={(checked) => handlePageChange(page.id, checked)}
          />
        </div>
      ))}

      <div className="w-full h-[1px] px-[15px] py-[10px] flex items-center">
        <div className="w-full h-[0.7px] bg-[#CDCDCD]" />
      </div>

      {/* Button footer section */}
      <div className="w-full h-[60px] px-[20px] py-[10px]">
        <button
          type="button"
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => {
            setButtonHovered(false)
            setButtonPressed(false)
          }}
          onMouseDown={() => setButtonPressed(true)}
          onMouseUp={() => setButtonPressed(false)}
          className={`
            w-full h-[40px] rounded-md
            font-[family-name:var(--font-montserrat)] text-[14px] text-[#1F2128]
            transition-colors duration-150
            ${
              buttonPressed
                ? 'bg-[#FFCE22]'
                : buttonHovered
                ? 'bg-[#FFD84D]'
                : 'bg-[#FFCE22]'
            }
          `}
        >
          Done
        </button>
      </div>
    </div>
  )
}
