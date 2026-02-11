# 📱 Responsive Strategy

Lumixis Digital employs a **Mobile-First Responsive Strategy**, ensuring the experience is premium regardless of the device—from a 320px phone to a 4K ultra-wide monitor.

## 1. Fluid Layouts
- **CSS Grid & Flexbox**: We avoid hardcoded pixel widths for containers.
  - **Grids**: Page sections use `grid-template-columns: repeat(auto-fit, minmax(300px, 1fr))` to automatically stack elements when space is restricted.
  - **Flex**: The navigation bar uses `flex-wrap: wrap` and `justify-content: space-between` to maintain alignment on smaller screens.

## 2. Breakpoints
We use a standardized set of breakpoints:
- **Mobile (< 768px)**: 1-column layout, full-width buttons, hamburger menu hidden until toggled.
- **Tablet (768px - 1024px)**: 2-column grids for feature cards, reduced padding.
- **Desktop (> 1024px)**: Full 3-column layout, horizontal navigation, and enhanced hover effects.

## 3. Image Optimization
- **Max-Width Constraints**: All images are styled with `max-width: 100%` and `height: auto` to prevent horizontal scrolling/overflow.
- **Lazy Loading**: `loading="lazy"` is used to ensure images only load as they enter the viewport, saving data for mobile users.

## 4. Mobile Menu Implementation
- **Drawer System**: We built a custom drawer that slides in from the right on mobile.
- **Accessibility**: The menu uses `aria-hidden` and `aria-expanded` states to ensure screen reader users can interact with the toggle correctly.

## 5. Mobile-Specific Adjustments
- **Touch Targets**: Buttons and links meet the minimum 44px x 44px touch target recommendation.
- **Typography Scaling**: Font sizes scale down slightly on mobile (via rem units) to maintain a balanced text-to-screen ratio.
