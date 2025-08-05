import { useState } from 'react'
import type { Bookmark } from '../../component2/Bookmark/Bookmark';


type Props = {
    onAdd: ( bookmark: Bookmark ) => void;
}

export const BookmarkForm: React.FC<Props> = ({ onAdd }) => {
    const [form, setForm ] = useState ({
        title: '', link: '', description: '', tags: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!form.title || !form.link) return;

        const newBookmark: Bookmark = {
            id: Date.now(),
            title: form.title,
            link: form.link,
            description: form.description,
            tags: form.tags.split(',').map(tag => tag.trim())
        };
        onAdd(newBookmark);
        setForm({title: '', link: '', description: '', tags: ''});
    };

    return(
        <form onSubmit={handleSubmit}>
            <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
            <input name="link" placeholder="Link" value={form.link} onChange={handleChange} required />
            <textarea name="description" placeholder="Description" value={form.description} on-Change={handleChange} />
            <input name="tags" placeholder="Tags" value={form.tags} onChange={handleChange} />
            <button type="submit">Add Bookmark</button>
        </form>
    );
};