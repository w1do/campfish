---
sessionId: session-260615-013238-h3fy
---

# Requirements

### Overview & Goals
The goal is to stretch the Hero section's container to the full width of the viewport (up to a maximum of 1920px) to create a more immersive and modern landing experience. Currently, the content is restricted by the standard 1280px `container-custom` class.

### Scope
- **In Scope**:
  - Modifying `src/components/home/Hero.astro` to increase the width of the main content container.
  - Adjusting text and search bar width constraints to match the wider layout.
- **Out of Scope**:
  - Changing the standard `container-custom` definition in `global.css` (as it affects other sections).
  - Modifying the Header or Footer width (unless necessary for alignment).


# Technical Design

### Current Implementation
- `Hero.astro` uses `container-custom` for its content wrapper, which limits the width to `1280px`.
- The content inside the container is further restricted by `max-w-2xl` (text) and `max-w-xl` (search bar).

### Proposed Changes
- **Wider Container**: Replace `container-custom` in `Hero.astro` with a new container that allows for `max-w-[1920px]`.
- **Expanded Content**: 
  - Increase the text block width from `max-w-2xl` to `max-w-4xl`.
  - Increase the search bar width from `max-w-xl` to `max-w-3xl` or `max-w-4xl`.
- **Responsive Padding**: Ensure consistent side padding (`px-4 sm:px-8 md:px-12`) is maintained as the screen expands.

### File Structure
- `src/components/home/Hero.astro`: Main implementation changes.


# Delivery Steps

###   Step 1: Expand Hero Container Width
The Hero section will use a wider container and its content will be allowed to expand.

- Replace `container-custom` in `Hero.astro` with a wide-width container (e.g., `max-w-[1920px] mx-auto px-4`).
- Add `w-full` to the `section` tag to ensure it explicitly takes the full viewport width.
- Update the background image container to ensure it maintains coverage across all screen widths.

###   Step 2: Adjust Hero Content and Search Bar Constraints
The text content and search bar will be adjusted to better fill the wider container.

- Increase the `max-w-2xl` constraint on the text wrapper to `max-w-4xl` or similar.
- Expand the search bar's `max-w-xl` to `max-w-3xl` to make it more prominent on wide screens.
- Verify that the layout remains responsive and centered on smaller devices.