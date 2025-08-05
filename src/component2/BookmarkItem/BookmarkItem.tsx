import { useState } from "react";
import type { Bookmark } from '../Bookmark/Bookmark';

type Props ={
    bookmark: Bookmark;
    onUpdate: (b: Bookmark) => void;
    onDelete: (id: number) => void;
}

export const BookmarkItem = ({ bookmark, onUpdate, onDelete}: Props) => {
    const [editing, setEditing] = useState(false);
    const [form, setForm] = useState({
        ...bookmark,
        tags: bookmark.tags.join(',')
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({...form, [e.target.name]:e.target.value});
    };

    const handleSave = () => {
        onUpdate({...form, tags: form.tags.split(',').map(tag => tag.trim())});
        setEditing(false);
    }
    return(
        <div className="bookmark-item">
            {
                editing ?(
                    <>
                        <input name="title" value={form.title} onChange={handleChange} />
                        <input name="link" value={form.link} onChange={handleChange} />
                        <input name="description" value={form.description} onChange={handleChange} />
                        <input name="tags" value={form.tags} onChange={handleChange} />
                        <button onClick={handleSave}>Save</button>
                    </>
            ):(
                <>
                    <h3>{bookmark.title}</h3>
                    <a href={bookmark.link} target="_blank">{bookmark.link}</a>
                    <p>{bookmark.description}</p>
                    <p><strong><u>Tags:</u>{bookmark.tags.join(',')}</strong></p>
                    <button onClick={() => setEditing(true)}>Edit</button>
                    <button onClick={() => onDelete(bookmark.id)}>Delete</button>
                </>
            )}
            
        </div>
    );
};