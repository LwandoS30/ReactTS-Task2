type Props = {
    searchTerm: string;
    setSearchTerm: (s: string) => void;
}

export const Searchbar =({ searchTerm, setSearchTerm}: Props) => (
    <input 
        className="search-bar"
        type ="text"
        placeholder="Search bookmarks..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
    />
)