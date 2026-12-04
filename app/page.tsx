import { getChatGPTUser } from './chatgpt-auth';
import WorkspaceApp from './workspace';
export const dynamic = 'force-dynamic';
export default async function Page(){const user=await getChatGPTUser();if(!user)return <main className="signin"><div className="brandmark">S</div><h1>A better welcome starts here.</h1><p>StayProof brings private guest verification and clear hotel operations into one workspace.</p><a className="btn primary" href="/signin-with-chatgpt?return_to=/" target="_top">Sign in to your workspace</a><small>Private development application · fictional identity providers only</small></main>;return <WorkspaceApp/>;}
