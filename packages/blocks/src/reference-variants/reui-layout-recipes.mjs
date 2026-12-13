/** @type {Record<string,Array<[string,string]>>} */
const families = {
  carousel: [
    ['Basic', 'basic'],
    ['Vertical', 'vertical'],
    ['Multiple Items', 'multiple'],
    ['Responsive Basis', 'responsive'],
    ['Autoplay', 'autoplay'],
    ['Centered Alignment', 'center'],
    ['Custom Spacing', 'spacing'],
    ['Image Overlays', 'overlay'],
    ['Thumbnail Strip', 'thumbs'],
    ['Overlay Thumbnails', 'overlayThumbs'],
    ['Dots Navigation', 'dots'],
  ],
  tabs: [
    ['Basic', 'basic'],
    ['Line Variant', 'line'],
    ['Vertical', 'vertical'],
    ['Vertical Line', 'verticalLine'],
    ['Icons', 'icons'],
    ['Full Width Icons', 'full'],
    ['Badge Counts', 'counts'],
    ['Side List Icons', 'sideIcons'],
    ['Segmented Control', 'segmented'],
  ],
  resizable: [
    ['Vertical split', 'vertical'],
    ['Horizontal split', 'horizontal'],
    ['Mixed Directions', 'mixed'],
    ['Nested Grips', 'nested'],
    ['Animated Pill', 'animated'],
    ['Spring Pill', 'spring'],
    ['Capsule Expansion', 'expand'],
    ['Nested Pills', 'nestedPills'],
    ['Three Panels', 'three'],
    ['Size Tracking', 'tracking'],
  ],
};
export const reuiLayoutRecipes = Object.entries(families).flatMap(([family, entries]) =>
  entries.map(([title, mode], i) => ({ id: 'reui-' + family + '-' + (i + 1), title, spec: { mode, family } })),
);
