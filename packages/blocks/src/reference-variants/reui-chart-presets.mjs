/** @type {Array<[string,string]>} */
const charts=[
 ['Basic Bars','bars'],['Multi-Dataset Bars','grouped'],['Diagonal Stripe Bars','stripe'],['Dotted Bars','dots'],['Striped Solid Bars','stripedSolid'],['3D Gradient Bars','gradientDepth'],['Gradient Bars','gradient'],['Isometric Bars','iso'],['Dotted Solid Bars','dotsSolid'],['Duotone Bars','duo'],['Animated Monochrome Bars','mono'],['Horizontal Bars','horizontal'],
 ['Gradient Area','areaGradient'],['Stacked Dashed Area','areaStack'],['Dotted Step Area','areaStep'],['Glowing Dot Area','areaDot'],['Forecast Line','forecast'],['Crosshatch Area','areaCross'],['Donut Center Total','donut'],['Donut Center Stats','donutStats'],['Striped Pie','pie'],['Active Segment Donut','donutActive'],['Gradient Radar','radarGradient'],['Glowing Stroke Radar','radarStroke'],['Radial Scores','radial'],
];
export const reuiChartRecipes=charts.map(([title,mode],i)=>({id:'reui-chart-'+(i+1),title,spec:{mode}}));
