import {expect,test} from '@playwright/test';

test('histogram overlays start at zero but stacked compares add each bin',async({page})=>{
 const sel='[data-chart-gallery-preview] svg rect';
 await page.goto('/chart-gallery/histogram-overlay/');
 const y=async () => page.locator(sel).evaluateAll(nodes=>nodes.slice(0,2).map(node=>Number(node.getAttribute('y'))+Number(node.getAttribute('height'))));
 const [overlayBase,overlaySecond]=await y();
 expect(overlayBase).toBeCloseTo(overlaySecond);
 await page.goto('/chart-gallery/histogram-stacked/');
 const [stackBase,stackSecond]=await y();
 expect(stackSecond).toBeLessThan(stackBase);
});

test('contours-only density renders twelve estimates with no point marks',async({page})=>{
 await page.goto('/chart-gallery/density-contours/');
 const root=page.locator('[data-chart-gallery-preview]');
 await expect(root.locator('svg path')).toHaveCount(12);
 await expect(root.locator('svg circle')).toHaveCount(0);
 await expect(root.locator('svg text')).toHaveCount(0);
 const contours=await root.locator('svg path').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('d')));
 expect(contours.every(Boolean)).toBeTruthy();
 expect(new Set(contours).size).toBe(12);
});

test('hexbin inspection exposes custom exact details on keyboard focus',async({page})=>{
 await page.goto('/chart-gallery/hexbin-custom-tooltip/');
 const root=page.locator('[data-chart-gallery-preview]');
 const button=root.getByRole('button',{name:'Bin B'});
 await button.focus();
 await expect(button).toHaveAccessibleDescription('15 observations · mean 73 ms.');
 const tooltip=root.getByRole('tooltip').filter({hasText:/15 observations/});
 const bounds=await tooltip.boundingBox();
 expect(bounds?.width??0).toBeGreaterThan(1);
});
