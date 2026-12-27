export const today = () => new Date().toISOString().slice(0, 10);
export const formatDate = (value, options = { month: 'long', day: 'numeric', year: 'numeric' }) => {
  if (!value) return '';
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, options);
};
export const makeNote = () => ({
  id: crypto.randomUUID(), title: '', content: '', date: today(), updatedAt: new Date().toISOString(), pinned: false, color: 'peach'
});
export const readNotes = () => {
  try { return JSON.parse(localStorage.getItem('little-journal-notes')) || []; }
  catch { return []; }
};
export const saveNotes = notes => localStorage.setItem('little-journal-notes', JSON.stringify(notes));
export function downloadNote(note, type = 'txt') {
  const title = note.title.trim() || 'Untitled note';
  const body = type === 'md' ? `# ${title}\n\n*${formatDate(note.date)}*\n\n${note.content}` : `${title}\n${formatDate(note.date)}\n\n${note.content}`;
  const blob = new Blob([body], { type: type === 'md' ? 'text/markdown' : 'text/plain' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `${title.replace(/[^a-z0-9-_ ]/gi, '').trim().replace(/\s+/g, '-') || 'note'}.${type === 'md' ? 'md' : 'txt'}`;
  link.click();
  URL.revokeObjectURL(link.href);
}
