export default function NoteItem({ note, deleteNote }) {
    return (
        <div className="note">
            <p>{note.text}</p>
            {note.tag && <span className="tag">{note.tag}</span>}
            <button onClick={() => deleteNote(note.id)}>❌</button>
        </div>
    );
}
