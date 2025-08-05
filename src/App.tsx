
import { useEffect, useState } from 'react'
import type { Bookmark } from './component2/Bookmark/Bookmark'
import { BookmarkForm } from './component2/BookmarkForm/BookmarkForm'
import { BookmarkList } from './component2/BookmarkList/BookmarkList'
import { Searchbar } from './component2/Searchbar/Searchbar'
import styles from './component2/Bookmark.module/Bookmark.module.css'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [ bookmarks, setBookmarks ] = useState<Bookmark[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const stored = localStorage.getItem('bookmarks');
    if(stored) setBookmarks(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);
  
  const addBookmark = (b: Bookmark) => {
    setBookmarks([...bookmarks, b]);
  };

  const updateBookmark = (updated: Bookmark) =>{
    setBookmarks(bookmarks.map(b => b.id === updated.id ? updated : b));
  };

  const deleteBookmark = (id: number) => {
    setBookmarks(bookmarks.filter(b => b.id !== id));
  }

  const filtered = bookmarks.filter(b =>
    [b.title, b.link, b.description, b.tags.join(' ')].some(field => 
      field.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );


  return (
    <>
      <div className="container">
        <h1>My Bookmarks</h1>
        <Searchbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <BookmarkForm onAdd={addBookmark} />
        <BookmarkList 
          bookmarks={filtered}
          onUpdate={updateBookmark}
          onDelete={deleteBookmark}
        />
      </div>
    </>
  )
}

export default App
