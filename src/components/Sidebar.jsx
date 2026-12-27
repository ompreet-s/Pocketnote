import { BookOpen, CalendarDays, Heart, Plus, Search, Sparkles } from 'lucide-react';
import { formatDate } from '../utils';

export default function Sidebar({ notes, activeId, onSelect, onCreate, query, onQuery, selectedDate, onDate, onShowAll, activeView }) {
  const dates = [...new Set(notes.map(n => n.date))];
  const recent = [...notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);
  return <aside className="sidebar">
    <a className="brand" href="#home" onClick={e => { e.preventDefault(); onShowAll(); }}><span className="brand-icon"><BookOpen size={20}/></span><span>little <b>journal</b><small>a home for your thoughts</small></span></a>
    <button className="new-note" onClick={onCreate}><Plus size={17}/> New note <span>⌘ N</span></button>
    <label className="search-box"><Search size={16}/><input placeholder="Find a note..." value={query} onChange={e => onQuery(e.target.value)} /><kbd>⌘ K</kbd></label>
    <div className="side-label">YOUR SPACE</div>
    <button className={`nav-item ${activeView === 'all' ? 'selected' : ''}`} onClick={onShowAll}><BookOpen size={17}/> All notes <span>{notes.length}</span></button>
    <section className="calendar-card">
      <div className="calendar-heading"><CalendarDays size={16}/><b>On this day</b></div>
      <div className="calendar-date">{formatDate(selectedDate)}</div>
      <input aria-label="Choose a date" type="date" value={selectedDate} onChange={e => onDate(e.target.value)} />
      <div className="calendar-hint">{dates.includes(selectedDate) ? 'A little memory lives here ✿' : 'Choose a day to find your notes'}</div>
    </section>
    <div className="side-label recent-label">RECENT PAGES</div>
    <div className="recent-list">{recent.length ? recent.map(note => <button key={note.id} className={`recent-item ${activeId === note.id ? 'active' : ''}`} onClick={() => onSelect(note.id)}><span className={`mini-dot ${note.color}`}/><span className="recent-text">{note.title || 'Untitled note'}<small>{formatDate(note.date, { month: 'short', day: 'numeric' })}</small></span>{note.pinned && <span className="pin-mark">♥</span>}</button>) : <p className="empty-recent">Your pages will show up here.</p>}</div>
    <div className="sidebar-bottom"><div className="tiny-flower">✿</div><span>Take a breath.<br/>You're right where you need to be.</span></div>
  </aside>;
}
