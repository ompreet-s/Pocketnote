import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, CheckSquare, FileText, Grid2X2, Image, List, Mic, Palette, Plus, Search, Sparkles, Trash2, Utensils, X } from 'lucide-react';
import './styles.css';

const starterNotes = [
  { id:'intentions', title:"Today's Intentions", text:'Water the pothos 🌱\nSketch logo ideas\nBrew chamomile tea\n15-min reading session', color:'yellow', icon:'✨', tag:'to-do', checks:[true,true,false,false] },
  { id:'groceries', title:'Grocery & Baking List', text:'Almond milk\nFresh strawberries\nMatcha powder\nCinnamon rolls', color:'peach', icon:'🛒', tag:'recipes' },
  { id:'ideas', title:'App Feature Ideas', text:'Add voice memo cards\nCustom washi tape stickers\nMood tracking emojis', color:'blue', icon:'💡', tag:'ideas' },
  { id:'gratitude', title:'Gratitude Journal', text:'The morning sunlight through the window, warm cinnamon oats, and cozying up with a good book.', color:'pink', icon:'📖', tag:'journal' },
  { id:'pancakes', title:'Sunday Pancakes Recipe', text:'57g sugar\n1 teaspoon ginger\n1 cup soda\n1 cup banana chips', color:'green', icon:'🍳', tag:'recipes' },
  { id:'playlist', title:'Cozy Lo-Fi Playlist', text:'Everlye Mink Songs\nDadeton Watch\nDa Lo-Full Sound\nBaze Live - Fan', color:'purple', icon:'♫', tag:'ideas' },
];
const navItems = [ ['All Notes',FileText], ['Quick Thoughts',Sparkles], ['To-Do Lists',CheckSquare], ['Daily Journal',BookOpen], ['Recipes & Ideas',Utensils], ['Mood Board',Palette], ['Trash',Trash2] ];
const colors = ['yellow','peach','blue','pink','green','purple'];
const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`;

export default function App() {
  const [notes,setNotes] = useState(() => { try { const saved=JSON.parse(localStorage.getItem('pocketnote-v1')); return Array.isArray(saved)?saved:starterNotes; } catch { return starterNotes; } });
  const [query,setQuery] = useState(''); const [tag,setTag] = useState(''); const [category,setCategory] = useState('All Notes');
  const [listView,setListView] = useState(false); const [editing,setEditing] = useState(null); const [modal,setModal] = useState(''); const [toast,setToast] = useState('');
  const [recording,setRecording] = useState(false); const recorder = useRef(null); const chunks = useRef([]); const uploadRef=useRef(null); const canvasRef=useRef(null); const drawing=useRef(false);
  useEffect(()=>{ localStorage.setItem('pocketnote-v1',JSON.stringify(notes)); },[notes]);
  const filtered=useMemo(()=>notes.filter(n=>{
    if(n.deleted) return category==='Trash'; if(category==='Trash') return false;
    const text=`${n.title} ${n.text} ${n.tag}`.toLowerCase();
    const categoryTag={'Quick Thoughts':'ideas','To-Do Lists':'to-do','Daily Journal':'journal','Recipes & Ideas':'recipes'}[category];
    return (!categoryTag||n.tag===categoryTag) && (!tag||n.tag===tag) && text.includes(query.toLowerCase());
  }),[notes,category,tag,query]);
  const flash=(message)=>{setToast(message);window.setTimeout(()=>setToast(''),2200)};
  function createNote(color='yellow', title='') { const n={id:id(),title,text:'',color,tag:'ideas'}; setNotes(old=>[n,...old]);setEditing(n.id);setModal(''); }
  function patchNote(noteId,patch){setNotes(old=>old.map(n=>n.id===noteId?{...n,...patch}:n));}
  function removeNote(noteId){setNotes(old=>old.map(n=>n.id===noteId?{...n,deleted:true}:n));setEditing(null);flash('Moved to Trash');}
  function toggleCheck(note,ix){const checks=[...(note.checks||[])];checks[ix]=!checks[ix];patchNote(note.id,{checks});}
  async function voiceMemo(){
    if(recording){recorder.current?.stop();setRecording(false);return;}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){flash('Voice recording is not supported in this browser');return;}
    try { const stream=await navigator.mediaDevices.getUserMedia({audio:true}); const rec=new MediaRecorder(stream);recorder.current=rec;chunks.current=[];rec.ondataavailable=e=>{if(e.data.size)chunks.current.push(e.data)};rec.onstop=()=>{const blob=new Blob(chunks.current,{type:rec.mimeType||'audio/webm'});const reader=new FileReader();reader.onload=()=>{const n={id:id(),title:'Voice Memo',text:'',color:'peach',tag:'ideas',audio:reader.result};setNotes(old=>[n,...old]);flash('Voice memo saved')};reader.readAsDataURL(blob);stream.getTracks().forEach(t=>t.stop())};rec.start();setRecording(true); } catch { flash('Please allow microphone access to record'); }
  }
  const selected=notes.find(n=>n.id===editing);
  const now=new Date(); const greeting=now.getHours()<12?'Good morning':now.getHours()<18?'Good afternoon':'Good evening';
  return <div className="app-shell">
    <aside className="sidebar">
      <button className="brand" onClick={()=>{setCategory('All Notes');setTag('');setEditing(null)}}><span className="mascot">🌱</span><span>PocketNote<span className="leaf">🌿</span></span></button>
      <div className="side-rule"/>
      <nav className="primary-nav">{navItems.map(([label,Icon])=><button key={label} className={`nav-item ${category===label?'active':''}`} onClick={()=>{setCategory(label);setTag('');setEditing(null)}}><Icon size={17}/>{label}</button>)}</nav>
      <div className="side-rule folder-rule"/>
      <div className="folder-heading">Folders <button title="Add folder" onClick={()=>flash('Folders are ready to organize your notes')}><Plus size={16}/></button></div>
      {['All Notes','Quick Thoughts','Daily Journal','Recipes & Ideas'].map((f,i)=><button key={f} className="folder-item" onClick={()=>{setCategory(f);setTag('');setEditing(null)}}><span className={`folder-icon f${i}`}>▱</span>{f}</button>)}
      <button className="profile" onClick={()=>flash('Cozy Thinker')}><span className="avatar">👩🏻</span><span><b>Cozy Thinker</b><small>PocketNote user</small></span><span className="profile-more">⌃</span></button>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="welcome"><h1>{greeting}, Omp! <span>☕</span></h1><p>{now.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})}</p></div>
        <label className="search"><Search size={17}/><input aria-label="Search notes" placeholder="Search" value={query} onChange={e=>setQuery(e.target.value)}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={14}/></button>}</label>
        <div className="tag-filter"><b>Filter by tags</b><div>{['journal','to-do','ideas','recipes'].map(t=><button className={tag===t?'chosen':''} key={t} onClick={()=>setTag(tag===t?'':t)}>#{t}</button>)}</div></div>
        <div className="view-switch"><button className={!listView?'on':''} aria-label="Grid view" onClick={()=>setListView(false)}><Grid2X2 size={17}/></button><button className={listView?'on':''} aria-label="List view" onClick={()=>setListView(true)}><List size={17}/></button></div>
      </header>
      {selected ? <section className="note-editor"><div className="edit-head"><button onClick={()=>setEditing(null)}>← Back to notes</button><div><button onClick={()=>patchNote(selected.id,{color:colors[(colors.indexOf(selected.color)+1)%colors.length]})}>Change color</button><button onClick={()=>removeNote(selected.id)}><Trash2 size={16}/> Trash</button></div></div><article className={`edit-paper ${selected.color}`}><div className="edit-symbol">{selected.icon||'✎'}</div><input value={selected.title} placeholder="Give this note a title" onChange={e=>patchNote(selected.id,{title:e.target.value})}/>{selected.image&&<img className="edit-image" src={selected.image} alt={selected.title}/>}<textarea value={selected.text} placeholder="Write a little something..." onChange={e=>patchNote(selected.id,{text:e.target.value})}/>{selected.audio&&<audio controls src={selected.audio}/>}</article></section> : <>
        <section className={`board ${listView?'list-view':''}`}>
          {filtered.map(note=><article key={note.id} className={`sticky ${note.color}`} onClick={()=>setEditing(note.id)}>
            <div className="tape"/>{note.pinned&&<span className="pin">⌁</span>}
            <h2><span>{note.icon||'✎'}</span>{note.title||'Untitled note'}</h2>
            {note.audio?<audio controls src={note.audio} onClick={e=>e.stopPropagation()}/>:note.image?<img src={note.image} alt={note.title}/>:note.tag==='to-do'&&note.checks ? <div className="checks">{note.text.split('\n').map((line,ix)=><label key={ix} onClick={e=>e.stopPropagation()}><input type="checkbox" checked={!!note.checks[ix]} onChange={()=>toggleCheck(note,ix)}/><span className={note.checks[ix]?'done':''}>{line}</span></label>)}</div>:<ul>{note.text.split('\n').filter(Boolean).map((line,ix)=><li key={ix}>{note.tag==='journal'?<span>{line}</span>:line}</li>)}</ul>}
            <span className="note-tag">#{note.tag}</span>
          </article>)}
          {!filtered.length&&<div className="empty"><span>📝</span><h2>No notes here yet</h2><p>Start with a small thought and let it grow.</p><button onClick={()=>createNote()}>＋ Add a note</button></div>}
        </section>
        <div className="quick-dock"><span className="dock-cat">🐱</span><button className="dock-add" onClick={()=>createNote()}><Plus size={17}/> Add Note</button><button className="dock-doodle" onClick={()=>setModal('doodle')}><span>✎</span> Doodle</button><button className={`dock-voice ${recording?'recording':''}`} onClick={voiceMemo}><Mic size={16}/>{recording?'Stop recording':'Voice Memo'}</button><button className="dock-upload" onClick={()=>uploadRef.current?.click()}><Image size={16}/> Upload Photo</button><input ref={uploadRef} hidden type="file" accept="image/*" onChange={e=>{const file=e.target.files?.[0];if(file){const reader=new FileReader();reader.onload=()=>{const n={id:id(),title:file.name.replace(/\.[^.]+$/,''),text:'',color:'blue',tag:'ideas',image:reader.result};setNotes(old=>[n,...old]);flash('Photo added to your notes')};reader.readAsDataURL(file)}e.target.value=''}}/></div>
      </>}
    </main>
    {modal==='doodle'&&<div className="modal-backdrop" onClick={()=>setModal('')}><div className="doodle-modal" onClick={e=>e.stopPropagation()}><header><h2>Little Doodle</h2><button onClick={()=>setModal('')} aria-label="Close"><X size={18}/></button></header><canvas ref={canvasRef} width="560" height="340" onPointerDown={e=>{drawing.current=true;const c=canvasRef.current,r=c.getBoundingClientRect();const ctx=c.getContext('2d');ctx.beginPath();ctx.moveTo((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height);c.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(!drawing.current)return;const c=canvasRef.current,r=c.getBoundingClientRect(),ctx=c.getContext('2d');ctx.lineWidth=3;ctx.lineCap='round';ctx.strokeStyle='#608d6d';ctx.lineTo((e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height);ctx.stroke()}} onPointerUp={()=>drawing.current=false}/><footer><button onClick={()=>canvasRef.current?.getContext('2d').clearRect(0,0,560,340)}>Clear</button><button className="save-doodle" onClick={()=>{const data=canvasRef.current.toDataURL();const n={id:id(),title:'Little Doodle',text:'',color:'yellow',tag:'ideas',image:data};setNotes(old=>[n,...old]);setModal('');flash('Doodle saved')}}>Save to notes</button></footer></div></div>}
    {toast&&<div className="toast"><Check size={15}/>{toast}</div>}
  </div>;
}
