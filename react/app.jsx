import React, { useEffect, useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import StatsPanel from './components/StatsPanel';
import "./index.css";

export default function App() {
    const [notes, setNotes] = useState(() => {
        const saved = JSON.parse(localStorage.getItem('notes')) || [];
        return saved;
    });

    const [search, setSearch] = useState('');

    useEffect(() => {
        localStorage.setItem('notes', JSON.stringify(notes));
    }, [notes]);

    const addNote = (note) => {
        setNotes((prev) => [note, ...prev]);
    };

    const deleteNote = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
    };

    const filtered = notes.filter((n) =>
        n.text.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="App">
            <h1>Hacker Notes</h1>

            <input
                className="search"
                placeholder="Search notes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <NoteForm addNote={addNote} />
            <NoteList notes={filtered} deleteNote={deleteNote} />
            <StatsPanel notes={notes} />
        </div>
    );
}


{/* THANK YOU FOR USING HACKER NOTES! */}
{/* THIS APPLICATION WAS CREATED TO HELP YOU MANAGE YOUR NOTES EFFICIENTLY. */}
{/* FEEL FREE TO ADD, DELETE, AND SEARCH YOUR NOTES AS NEEDED. */}
{/* YOUR NOTES WILL BE SAVED LOCALLY IN YOUR BROWSER FOR EASY ACCESS. */}
{/* ENJOY USING HACKER NOTES! */}