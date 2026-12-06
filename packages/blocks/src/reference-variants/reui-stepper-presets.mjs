/** @typedef {{label:string;detail:string;mark?:string;badge?:string;time?:string;facts?:Array<[string,string]>}} Step */
/** @typedef {{label:string;mode:string;steps:Step[];initial?:number;controls?:boolean;finish?:boolean;loading?:number}} StepSpec */
/** @param {string} label @param {string} detail @param {Partial<Step>} [meta] @returns {Step} */
const step=(label,detail,meta)=>({label,detail,...meta});
const simple=[step('Start','Collect the inputs for this example.'),step('Configure','Set the options for this run.'),step('Review','Check the draft before finishing.')];
const profile=[step('Account','Choose account preferences.'),step('Profile','Review the profile details.'),step('Review','Read the draft before continuing.')];
const checkout=[step('Contact','Review the contact fields.'),step('Payment','Inspect the example payment details.'),step('Verify','Review the verification requirements.'),step('Preview','Review the order draft. Nothing is submitted.')];
/** @type {Array<[string,StepSpec]>} */
const items=[
  ['Basic',{label:'Guided workflow',mode:'basic',steps:simple,initial:2}],
  ['Completed State',{label:'Review progress',mode:'checked',steps:simple,initial:2}],
  ['Loading State',{label:'Processing example',mode:'busy',steps:simple,initial:2,loading:2}],
  ['Controlled',{label:'Controlled workflow',mode:'controlled',steps:simple,initial:2,controls:true}],
  ['Labels Below',{label:'Workflow labels',mode:'below',steps:simple,initial:2}],
  ['Left Aligned Titles',{label:'Checkout sequence',mode:'left',steps:checkout,initial:2}],
  ['Icons & Badges',{label:'Account checks',mode:'badged',steps:[
    step('Contact','Review the contact summary.',{mark:'@',badge:'PROFILE'}),
    step('Payment','Inspect sample payment fields.',{mark:'$',badge:'DRAFT'}),
    step('Verify','Read the required checks.',{mark:'#',badge:'REVIEW'}),
  ],initial:2,controls:true}],
  ['Descriptions',{label:'Account setup',mode:'described',steps:profile,initial:2}],
  ['Inline Titles',{label:'Account sequence',mode:'inline',steps:profile,initial:2}],
  ['Title & Caption',{label:'Stage captions',mode:'caption',steps:[
    step('Prepare','Gather the inputs.',{badge:'INPUT'}),
    step('Process','Review the draft settings.',{badge:'WORK'}),
    step('Close','Read the run summary.',{badge:'OUTPUT'}),
  ],initial:2}],
  ['Bar With Titles',{label:'Checkout progress',mode:'bar',steps:checkout,initial:2}],
  ['Segmented Bar',{label:'Segmented workflow',mode:'segments',steps:simple,initial:1,controls:true}],
  ['Vertical Descriptions',{label:'Vertical account setup',mode:'vertical-detail',steps:profile,initial:2}],
  ['Vertical',{label:'Vertical processing',mode:'vertical',steps:simple,initial:2,loading:2}],
  ['Vertical Titles',{label:'Setup checklist',mode:'vertical-title',steps:profile,initial:2,controls:true,finish:true}],
  ['Delivery Stops',{label:'Delivery route',mode:'delivery',steps:[
    step('North depot','Load the sample route manifest.',{time:'09:12'}),
    step('Market Street','Review the drop-off instruction.',{time:'09:31'}),
    step('Library Square','Check the delivery contact note.',{time:'09:48'}),
    step('Station Court','Review the access instruction.',{time:'10:05'}),
    step('South depot','Inspect the route summary.',{time:'10:20'}),
  ],initial:3,controls:true,finish:true}],
  ['Dotted Progress',{label:'Workspace setup',mode:'dotted',steps:[
    step('Account','Prepare the profile.'),step('Workspace','Review workspace details.'),step('Team','Check draft team roles.'),
    step('Billing','Review the sample plan.'),step('Review','Review the configuration.'),
  ],initial:4,controls:true,finish:true}],
  ['Stage Details',{label:'Shipment timeline',mode:'timeline',steps:[
    step('Loaded','The sample manifest was loaded.',{time:'15:08',facts:[['Depot','N12'],['Load','8 parcels']]}),
    step('Departed','The example route left its depot.',{time:'15:10',facts:[['Gate','C2'],['Status','On schedule']]}),
    step('In transit','The example vehicle is between stops.',{time:'15:18',facts:[['Route','West loop'],['Delay','6 min']]}),
    step('Delivery','The last example stop is being reviewed.',{time:'15:28',facts:[['Stop','8 of 8'],['Window','5 min']]}),
    step('Return','The route is back at the depot.',{time:'15:45',facts:[['Depot','N12'],['Battery','62%']]}),
  ],initial:3,controls:true,finish:true}],
];
export const reuiStepperPresets=items.map(([title,spec],index)=>({id:'reui-stepper-'+(index+1),title,spec}));
