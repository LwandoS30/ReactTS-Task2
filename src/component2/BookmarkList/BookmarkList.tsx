import type { Bookmark } from '../Bookmark/Bookmark'
import { BookmarkItem } from '../BookmarkItem/BookmarkItem'

type Props ={
    bookmarks: Bookmark[];
    onUpdate: (b: Bookmark) => void;
    onDelete: (id: number) => void;
}

export const BookmarkList = ({ bookmarks, onUpdate, onDelete}: Props) => (
    <div>
        {bookmarks.map(bookmark =>(
            <BookmarkItem
                key={bookmark.id}
                bookmark={bookmark}
                onUpdate={onUpdate}
                onDelete={onDelete}
            />
        ))}
    </div>
);