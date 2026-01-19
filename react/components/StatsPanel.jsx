export default function StatsPanel({ notes }) {
    const total = notes.length;
    const pinned = notes.filter((note) => note.tag === 'pinned').length;
    const tagged = notes.filter((note) => note.tag).length;

    return (
        <div className="Stats">
            <h2>Notes Statistics</h2>
            <p>Total Notes: {total}</p>
            <p>Pinned Notes: {pinned}</p>
            <p>Tagged Notes: {tagged}</p>
        </div>
    );
}