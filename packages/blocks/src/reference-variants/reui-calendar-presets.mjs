/** @type {Record<string,Array<[string,string]>>} */
const families={
 calendar:[['Basic','basic'],['Range','range'],['Disabled Dates','disabled'],['Multiple Days','multiple'],['Circular Days','dayMarkers'],['Circular Range','rangeMarkers'],
 ['Right Navigation','rightNav'],['Month Year Select','monthYear'],['Year Select','yearSelect'],['Week Numbers','weeks'],['Current Month Button','current'],['Today Button','today'],
 ['Year View','year'],['Time Slots','times'],['Date Presets','presets'],['Range Presets','rangePresets'],['Pricing','pricing'],['Forward Presets','future'],['Appointment','appointment'],
 ['Two Months','two'],['Two Month Range','twoRange'],['Event List','events'],['Localized','localized'],['Date Picker','datePicker'],['Date Range Picker','rangePicker'],
 ['Picker Year View','yearPicker'],['Picker Time Slots','timePicker'],['Picker Presets','presetPicker'],['Range Picker Presets','rangePresetPicker'],['Date Time Range','datetime']],
 'event-calendar':[['All Views','views'],['Room Bookings','rooms'],['Event Form Dialog','create'],['Custom Event Chips','chips'],['Drag-to-Book','drag']],
};
export const reuiCalendarRecipes=Object.entries(families).flatMap(([family,entries])=>entries.map(([title,mode],i)=>({id:'reui-'+family+'-'+(i+1),title,spec:{mode,family}})));
