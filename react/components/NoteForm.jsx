import { useState } from 'react';

export default function NoteForm({ addNote }) {
    const [text, setText] = useState('');
    const [tag, setTag] = useState('');

    const submit = (e) => {
        e.preventDefault();
        if (!text) return;

        addNote({
            id: Date.now(),
            text,
            tag,
        });

        setText('');
        setTag('');
    };

    return (
        <form onSubmit={submit} className="form">
            <input
                placeholder="Enter note text"
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <input
                placeholder="#tag"
                value={tag}
                onChange={(e) => setTag(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
}

{/* THANK YOU FOR USING HACKER NOTES! */}
{/* THIS APPLICATION WAS CREATED TO HELP YOU MANAGE YOUR NOTES EFFICIENTLY. */}
{/* FEEL FREE TO ADD, DELETE, AND SEARCH YOUR NOTES AS NEEDED. */}
{/* YOUR NOTES WILL BE SAVED LOCALLY IN YOUR BROWSER FOR EASY ACCESS. */}
{/* ENJOY USING HACKER NOTES! */}