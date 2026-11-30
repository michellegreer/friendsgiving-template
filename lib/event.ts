import "server-only";
type EventConfig={title:string;date:string;time:string;address:string;hosts:string;welcome:string;guests:{id:string;name:string}[];dishes:{id:string;name:string;slots:number}[]};
export const event:EventConfig={title:"",date:"",time:"",address:"",hosts:"",welcome:"",guests:[],dishes:[]};
