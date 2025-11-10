import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Header from "./components/Header";
import CategoryTabs from "./components/CategoryTabs";
import BookmarkList from "./components/BookmarkList";
import AddBookmarkModal from "./components/AddBookmarkModal";
import { loadBookmarks, saveBookmarks } from "./utils/storage";
import { sampleBookmarks } from "./data/bookmarks";
import type { Bookmark } from "./data/bookmarks";

const AppContainer = styled.div`
  min-height: 100vh;
  background-color: #121212;
  display: flex;
  flex-direction: column;
`;

const SearchContainer = styled.div`
  padding: 1rem 2rem;
  background-color: #1e1e1e;
  border-bottom: 1px solid #333;

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 400px;
  padding: 0.75rem 1rem;
  border-radius: 8px;
  border: 1px solid #444;
  background-color: #2a2a2a;
  color: #ffffff;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #64b5f6;
  }

  &::placeholder {
    color: #888;
  }

  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const App: React.FC = () => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Load bookmarks on mount
  useEffect(() => {
    const storedBookmarks = loadBookmarks();
    if (storedBookmarks.length === 0) {
      // Initialize with sample data if no stored bookmarks
      setBookmarks(sampleBookmarks);
      saveBookmarks(sampleBookmarks);
    } else {
      setBookmarks(storedBookmarks);
    }
  }, []);

  // Save bookmarks whenever bookmarks change
  useEffect(() => {
    if (bookmarks.length > 0) {
      saveBookmarks(bookmarks);
    }
  }, [bookmarks]);

  // Get unique categories
  const categories = [
    "All",
    ...Array.from(new Set(bookmarks.map((b) => b.category))),
  ];

  // Filter bookmarks based on category and search
  const filteredBookmarks = bookmarks.filter((bookmark) => {
    const matchesCategory =
      selectedCategory === "All" || bookmark.category === selectedCategory;
    const matchesSearch =
      bookmark.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bookmark.url.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddBookmark = (newBookmark: Omit<Bookmark, "id">) => {
    const bookmark: Bookmark = {
      ...newBookmark,
      id: Date.now().toString(),
    };
    setBookmarks((prev) => [...prev, bookmark]);
  };

  const handleDeleteBookmark = (id: string) => {
    setBookmarks((prev) => prev.filter((bookmark) => bookmark.id !== id));
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <AppContainer>
      <Header onAddBookmark={handleOpenModal} />
      <SearchContainer>
        <SearchInput
          type="text"
          placeholder="Search bookmarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </SearchContainer>
      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <BookmarkList
        bookmarks={filteredBookmarks}
        onDelete={handleDeleteBookmark}
      />
      <AddBookmarkModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onAdd={handleAddBookmark}
        categories={categories.slice(1)} // Exclude 'All'
      />
    </AppContainer>
  );
};

export default App;
