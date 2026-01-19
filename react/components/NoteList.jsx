import NoteItem from "./NoteItem";

export default function NoteList({ notes, deleteNote }) {
    return (
        <div className="list">
            {notes.length === 0 && <p>No notes found.</p>}
            {notes.map((note) => (
                <NoteItem key={note.id} note={note} deleteNote={deleteNote} />
            ))}
        </div>
    );
}
