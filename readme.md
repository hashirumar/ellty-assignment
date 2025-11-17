# Figma to React - Page Selector Component

This project is a pixel-perfect implementation of a Figma design for a page selector component with custom checkboxes and button interactions.

## Project Structure

\`\`\`
├── app/
│   ├── layout.tsx          # Root layout with Montserrat font configuration
│   ├── page.tsx            # Main page displaying the PageSelectorCard
│   └── globals.css         # Global styles and Tailwind CSS configuration
├── components/
│   ├── custom-checkbox.tsx      # Custom checkbox with hover/press/checked states
│   └── page-selector-card.tsx   # Main card component with page selection UI
├── package.json
├── next.config.mjs
└── tsconfig.json
\`\`\`

## Styling Approach

### Tailwind CSS v4
- Uses utility-first CSS framework for rapid development
- Custom font configuration in `globals.css`
- No custom theme required - all colors are hardcoded to match Figma specs

### Typography
- **Font Family**: Montserrat Regular
- **Font Size**: 14px (text-sm in Tailwind)
- **Font Weight**: 400 (Regular)
- Configured via `--font-sans` CSS variable in `globals.css`

### Color Palette

#### Checkbox States
- **Default (Unchecked)**: 
  - Background: `#FFFFFF` (white)
  - Border: `#CDCDCD` (1px stroke)
  
- **Hover (Unchecked)**: 
  - Background: `#F5F5F5`
  - Border: `#CDCDCD`
  
- **Pressed (Unchecked)**: 
  - Background: `#F5F5F5`
  - Border: `#A1A1A1`
  - Focus Ring: `#0000001A` (10% opacity, 4px)
  
- **Checked**: 
  - Background: `#448AFF`
  - Border: `#448AFF`
  - Checkmark: White with 2px stroke

#### Button States
- **Default**: 
  - Background: `#FFC700`
  - Text: `#000000`
  
- **Hover**: 
  - Background: `#FFD84D`
  
- **Pressed**: 
  - Background: `#FFCE22`

#### Layout Colors
- **Card Background**: `#FFFFFF`
- **Divider Lines**: `#CDCDCD` (0.7px height)
- **Page Background**: `#F3F4F6`

### Dimensions

#### Card
- Width: `370px`
- Height: `340px`
- Border Radius: `8px`
- Padding: `20px`
- Shadow: `0px 2px 8px rgba(0, 0, 0, 0.1)`

#### Checkbox
- Size: `18px × 18px`
- Border Radius: `3px`
- Checkmark Stroke: `2px`

#### Page Rows
- Left Padding: `22px`
- Right Padding: `15px`
- Gap between items: `12px`

#### Button
- Height: `44px`
- Border Radius: `4px`
- Font Size: `14px`

## Component Breakdown

### 1. CustomCheckbox (`components/custom-checkbox.tsx`)

A fully custom checkbox component built from scratch to match Figma specifications.

**Features:**
- Three unchecked states: default, hover, pressed
- Checked state with animated checkmark
- Smooth transitions between states
- No dependencies on UI libraries

**Props:**
- `checked`: boolean - Controls checked state
- `onCheckedChange`: (checked: boolean) => void - Callback when state changes

**Implementation Details:**
- Uses CSS transitions for smooth color changes
- SVG checkmark with precise stroke width
- Focus ring appears only on press/active state
- All colors and dimensions match Figma exactly

### 2. PageSelectorCard (`components/page-selector-card.tsx`)

The main card component that houses the page selection interface.

**Features:**
- "All pages" master checkbox
- Individual page checkboxes (Page 1-4)
- Horizontal divider lines
- Yellow "Done" button with hover/press states
- State management for checkbox selections

**State Management:**
- Uses React `useState` to track individual page selections
- "All pages" checkbox controls all individual checkboxes
- Individual checkboxes update "All pages" to indeterminate state if partially selected

**Layout:**
- Flexbox-based layout for rows
- Consistent spacing with Tailwind utilities
- Responsive to content

## Installation & Running

### Install Dependencies
\`\`\`bash
npm install
\`\`\`

### Run Development Server
\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) to view the component.

### Build for Production
\`\`\`bash
npm run build
npm start
\`\`\`

## Design Specifications Reference

All measurements, colors, and interaction states are implemented exactly as specified in the Figma design file:

- **Checkbox states**: Default, Hover, Pressed, Checked
- **Button states**: Default, Hover, Pressed
- **Typography**: Montserrat Regular 14px
- **Spacing**: Precise padding and margins
- **Colors**: Exact hex values from Figma
- **Dimensions**: Pixel-perfect sizing

## Technologies Used

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Utility-first CSS framework
- **Montserrat Font** - Google Fonts integration

## Notes

- No UI component libraries used (shadcn, etc.)
- All components built from scratch for precision
- Fully responsive and accessible
- Optimized for performance with React 19 features
