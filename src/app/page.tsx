'use client';
import {useEffect,useState,useRef} from 'react';
import Image from 'next/image';
import {createClient,type Session} from '@supabase/supabase-js';
import GoogleButton from './GoogleButton';
import Reviewer from './Reviewer';
const url=process.env.NEXT_PUBLIC_SUPABASE_URL;
const key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const db=url&&key?createClient(url,key):null;
export default function Home(){
 const [preview,setPreview]=useState(true);
 const [session,setSession]=useState<Session|null>(null);
 const [ready,setReady]=useState(false);
 const [role,setRole]=useState<string|null>(null);
 const [checked,setChecked]=useState(false);
 const [error,setError]=useState('');
 const busy=useRef(false);
 useEffect(()=>{if(!db){setError('Authentication is not configured.');setReady(true);return}const {data:{subscription}}=db.auth.onAuthStateChange((_event,s)=>{setSession(s);setReady(true)});return()=>subscription.unsubscribe()},[]);
 const uid=session?.user.id;
 useEffect(()=>{let active=true;setRole(null);setChecked(false);if(uid&&db){void db.from('gurukul_user_roles').select('role').eq('user_id',uid).maybeSingle().then(({data,error})=>{if(!active)return;if(error)setError('Could not verify school access. Please refresh.');else setRole(data?.role??null);setChecked(true)})}return()=>{active=false}},[uid]);
 async function login(credential:string,nonce:string){if(!db||busy.current)return;busy.current=true;setError('');try{const {error}=await db.auth.signInWithIdToken({provider:'google',token:credential,nonce});if(error)setError('Sign-in failed. Please try again.')}catch{setError('Sign-in failed. Please try again.')}finally{busy.current=false}}
 async function logout(){if(!db)return;const {error}=await db.auth.signOut({scope:'local'});if(error)setError('Could not sign out. Please retry.');else{setSession(null);setRole(null);setError('')}}
 if(preview)return <Reviewer exit={()=>setPreview(false)}/>;
 return <main className="welcome"><div className="welcome-content"><Image unoptimized src="/nataraj-ivory.svg" width={87} height={87} alt="Nataraj emblem"/><strong className="wordmark">gurukul</strong><div className="definition"><span lang="hi">गुरुकुल</span><span>·</span><em>a place of learning</em></div><span className="gold-line"/><button onClick={()=>setPreview(true)}>Reviewer demo</button><p className="welcome-tag">rooted in tradition. growing together.</p>{!ready?<p>Loading…</p>:!session?<GoogleButton onCredential={login}/>:<><p className="small">{session.user.email}</p><p>{!checked?'Checking school access…':role?'School access: '+role:'Your account is awaiting school approval.'}</p>{role&&<p className="small">Attendance features are being connected. No attendance can be recorded yet.</p>}<div className="mode-choice"><button onClick={logout}>Sign out</button></div></>}{error&&<p role="alert">{error}</p>}</div></main>
}
