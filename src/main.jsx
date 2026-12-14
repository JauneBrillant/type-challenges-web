import React,{useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import CodeMirror from '@uiw/react-codemirror';
import {javascript} from '@codemirror/lang-javascript';
import './style.css';
const api='https://api.github.com/repos/JauneBrillant/type-challenges/contents/solutions';
const extensions=[javascript({typescript:true})];
function App(){
 const [files,setFiles]=useState([]),[path,setPath]=useState(''),[source,setSource]=useState(''),[original,setOriginal]=useState(''),[status,setStatus]=useState('Loading files…'),[errors,setErrors]=useState([]),[busy,setBusy]=useState(true);
 useEffect(()=>{fetch(api).then(r=>{if(!r.ok)throw Error('GitHub '+r.status);return r.json()}).then(items=>{const list=items.filter(x=>x.type==='file'&&x.name.endsWith('.ts'));setFiles(list);setPath(list[0]?.path||'');if(!list.length){setStatus('No files');setBusy(false)}}).catch(e=>{setStatus(String(e));setBusy(false)})},[]);
 useEffect(()=>{if(!path)return;let active=true;setBusy(true);setErrors([]);setStatus('Loading…');fetch('https://raw.githubusercontent.com/JauneBrillant/type-challenges/main/'+path.split('/').map(encodeURIComponent).join('/')).then(r=>{if(!r.ok)throw Error('GitHub '+r.status);return r.text()}).then(s=>{if(!active)return;setOriginal(s);setSource(localStorage.getItem('draft:'+path)??s);setStatus('Ready');setBusy(false)}).catch(e=>{if(active){setSource('');setOriginal('');setStatus(String(e));setBusy(false)}});return()=>{active=false}},[path]);
 function edit(s){setSource(s);localStorage.setItem('draft:'+path,s);setErrors([]);setStatus('Draft saved locally')}
 async function run(){setBusy(true);try{const {check}=await import('./compiler');const e=await check(source);setErrors(e);setStatus(e.length?e.length+' errors':'No errors')}catch(e){setStatus(String(e))}finally{setBusy(false)}}
 return <main><header><select aria-label="File" value={path} disabled={busy} onChange={e=>setPath(e.target.value)}>{files.map(f=><option key={f.path} value={f.path}>{f.name}</option>)}</select><button disabled={busy||!path} onClick={run}>Check</button><button disabled={busy||!path} onClick={()=>{if(confirm('Discard local draft?')){localStorage.removeItem('draft:'+path);setSource(original);setErrors([]);setStatus('Ready')}}}>Reset</button></header><div className="editor"><CodeMirror key={path} value={source} editable={!busy} height="100%" theme="dark" extensions={extensions} onChange={edit} basicSetup={{lineNumbers:true,foldGutter:false,highlightActiveLine:true}}/></div>{errors.length>0&&<aside>{errors.map((e,i)=><pre key={i}>{e}</pre>)}</aside>}<footer><b>EDIT</b><span>{path||'solutions/'}</span><span>{status}</span></footer><div className="command">: <span>Local drafts · GitHub read only</span></div></main>
}
createRoot(document.getElementById('root')).render(<App/>);