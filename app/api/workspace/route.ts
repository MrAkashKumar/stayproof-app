import { env } from 'cloudflare:workers';
import { getChatGPTUser } from '../../chatgpt-auth';
import { seed, transition, project, roles } from '../../../lib/domain';
import type { Workspace, Role, Action } from '../../../lib/domain';
export const dynamic = 'force-dynamic';
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
async function load(owner:string){
 if(!env.DB)throw new Error('Database is not configured. Apply the documented migration.');
 await env.DB.prepare('INSERT OR IGNORE INTO workspaces (owner, revision, data) VALUES (?, 0, ?)').bind(owner,JSON.stringify(seed())).run();
 const row=await env.DB.prepare('SELECT revision, data FROM workspaces WHERE owner = ?').bind(owner).first<{revision:number;data:string}>();
 if(!row)throw new Error('Workspace unavailable');return {revision:row.revision,state:JSON.parse(row.data) as Workspace};
}
export async function GET(request:Request){try{const user=await getChatGPTUser();if(!user)return json({error:'Sign in to open your private demo workspace.'},401);const url=new URL(request.url);const role=(url.searchParams.get('role')||'hotel') as Role;if(!roles.includes(role))return json({error:'Invalid perspective'},400);const row=await load(user.userId);return json({revision:row.revision,...project(row.state,role,url.searchParams.get('token')||undefined),mode:'demo'});}catch(e){return json({error:e instanceof Error?e.message:'Unable to load workspace'},400);}}
export async function POST(request:Request){try{
 const user=await getChatGPTUser();if(!user)return json({error:'Authentication required'},401);
 const origin=request.headers.get('origin');if(!origin||new URL(origin).host!==new URL(request.url).host)return json({error:'Same-origin request required'},403);
 const body=await request.text();if(body.length>4096)return json({error:'Request too large'},413);
 const input=JSON.parse(body) as {role:Role;revision:number;action:Action};
 if(!roles.includes(input.role)||!Number.isInteger(input.revision)||!input.action||typeof input.action.type!=='string')return json({error:'Invalid request'},400);
 // Perspectives are owner-controlled DEMO actors, not deployable staff memberships.
 const row=await load(user.userId);if(row.revision!==input.revision)return json({error:'Workspace changed. Refresh and retry.'},409);
 const next=transition(row.state,input.action,input.role);
 const result=await env.DB!.prepare('UPDATE workspaces SET data = ?, revision = revision + 1 WHERE owner = ? AND revision = ?').bind(JSON.stringify(next),user.userId,row.revision).run();
 if(!result.meta.changes)return json({error:'Workspace changed. Refresh and retry.'},409);
 return json({revision:row.revision+1,...project(next,input.role,input.action.token),mode:'demo'});
 }catch(e){return json({error:e instanceof Error?e.message:'Action could not be completed'},400);}}
