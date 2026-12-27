import { FileText, Pin, Plus } from 'lucide-react';
import { formatDate } from '../utils';

export default function NoteList({ notes, activeId, onSelect, onCreate, heading, subtitle }) {
  return <section className="list-pane"><div className="list-top"><div><div className="eyebrow">YOUR LITTLE COLLECTION</div><h1>{heading}</h1><p>{subtitle}</p></div><button className="round-add" onClick={onCreate} aria-label="Create a note"><Plus size={19}/></button></div>
    <div className="note-count"><span>{notes.length} {notes.length === 1 ? 'page' : 'pages'}</span><i/> <span>saved just for you</span></div>
    <div className="note-cards">{notes.length ? notes.map(note => <button key={note.id} className={`note-card ${note.color} ${activeId === note.id ? 'current' : ''}`} onClick={() => onSelect(note.id)}><div className="card-head"><span className="card-date">{formatDate(note.date, { month: 'short', day: 'numeric', year: 'numeric' })}</span>{note.pinned && <Pin size={14}/>}</div><h3>{note.title || 'Untitled note'}</h3><p>{note.content.trim() || 'A fresh page, ready for your thoughts...'}</p><div className="card-foot"><span><FileText size={13}/> {note.content.trim() ? note.content.trim().split(/\s+/).length + ' words' : 'Blank page'}</span><span className="read-label">Open page ↗</span></div></button>) : <div className="empty-state"><div className="empty-illustration">✎</div><h3>Your story starts here</h3><p>Make a little space for whatever’s on your mind.</p><button onClick={onCreate}><Plus size={16}/> Write your first note</button></div>}</div>
  </section>;
}
