export type Role='ADMIN'|'CLIENT';
export type ServiceStatus='NOT_STARTED'|'IN_PROGRESS'|'COMPLETED'|'ACTION_REQUIRED'|'OVERDUE';
export interface User{id:string;email:string;role:Role;clientId?:string;token?:string}
