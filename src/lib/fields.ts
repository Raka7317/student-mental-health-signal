export type Field={name:string;label:string;options?:string[];min?:number;max?:number;int?:boolean;text?:boolean};
const hours=(name:string,label:string):Field=>({name,label,min:0,max:24});
export const groups:{title:string;fields:Field[]}[]=[
{title:"About you",fields:[{name:"age",label:"Age",min:10,max:100,int:true},{name:"gender",label:"Gender",options:["Male","Female"]},{name:"country",label:"Country",text:true},
{name:"academic_level",label:"Academic level",options:["High School","Undergraduate","Graduate"]}]},
{title:"Phone habits",fields:[{name:"most_used_platform",label:"Most-used platform",options:"Facebook,Instagram,Snapchat,Twitter,YouTube,TikTok,LinkedIn,LINE,KakaoTalk,VKontakte,WhatsApp,WeChat".split(",")},
{name:"purpose_of_use",label:"Main purpose",options:["Networking","Education","Entertainment","News"]},hours("avg_daily_usage_hours","Screen time (hours a day)"),{name:"daily_unlocks",label:"Phone unlocks a day",min:0,int:true}]},
{title:"Your day",fields:[hours("sleep_hours_per_night","Sleep (hours a night)"),hours("study_hours","Study (hours a day)"),hours("physical_activity_hours","Physical activity (hours a day)"),
{name:"stress_level",label:"Stress level",options:["Low","Medium","High","Very High"]}]}];
export const fields=groups.flatMap(g=>g.fields);
export function validate(f:Field,v=""){
 if(!v.trim())return "Enter a value for this field.";
 if(f.min===undefined)return "";
 const n=Number(v),max=f.max??Infinity;
 if(!(n>=f.min&&n<=max))return f.max?`Enter a number from ${f.min} to ${f.max}.`:"Enter 0 or more.";
 return f.int&&!Number.isInteger(n)?"Enter a whole number.":"";
}
