/** @type {Record<string,Array<[number,string,string]>>} */
const families={
 timeline:[[1,'Basic','basic'],[2,'Roadmap','roadmap'],[3,'Order Status','order'],[4,'Git Activity','git'],[5,'Milestones','milestones'],[6,'Pipeline Steps','pipeline'],[7,'Roadmap Items','items'],[8,'Horizontal','horizontal'],[9,'Leading Labels','leading'],[10,'Deployment Log','deploy'],[11,'Avatar Activity','avatars'],[12,'Compact Milestones','compact']],
 gantt:[[4,'Settings Menu','settings'],[5,'Drag Reorder','reorder'],[6,'Quarter Roadmap','quarter'],[7,'Capacity Board','capacity'],[8,'Task Table','table'],[9,'Baseline Tracking','baseline'],[10,'Dependencies & Milestones','dependencies'],[11,'Working Days','working']],
 trace:[
 [1,'Agent Steps','agent'],[2,'Streaming Run','stream'],[3,'Chat Turn','chat'],[4,'Subagents','workers'],[5,'Change Approval','approval'],[6,'Cited Sources','sources'],[7,'Support Copilot','support'],[8,'Install Summary','install'],[9,'CI Pipeline','ci'],[10,'Request Spans','spans'],[11,'Error Breadcrumbs','error'],[12,'Query Plan','query'],[13,'Data Pipeline','data'],[14,'Webhook Retries','webhook'],[15,'CSV Import','csv'],[16,'Security Audit','audit'],[17,'Review Findings','findings'],[18,'Eval Results','eval'],[19,'Access Decision','access'],[20,'Identity Review','identity'],[21,'Domain Setup','domain'],[22,'Transcode','transcode']],
};
export const reuiProcessRecipes=Object.entries(families).flatMap(([family,entries])=>entries.map(([n,title,mode])=>({id:'reui-'+family+'-'+n,title,spec:{family,mode,title}})));
