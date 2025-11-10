import React from "react";
import styled from "styled-components";
import { motion, AnimatePresence } from "framer-motion";
import BookmarkCard from "./BookmarkCard";
import type { Bookmark } from "../data/bookmarks";

const ListContainer = styled.div`
  padding: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;

  @media (max-width: 768px) {
    padding: 1rem;
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

const EmptyState = styled(motion.div)`
  grid-column: 1 / -1;
  text-align: center;
  padding: 3rem 1rem;
  color: #888;
`;

const EmptyTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
  color: #ffffff;
`;

const EmptyText = styled.p`
  font-size: 1rem;
`;

interface BookmarkListProps {
  bookmarks: Bookmark[];
  onDelete: (id: string) => void;
}

const BookmarkList: React.FC<BookmarkListProps> = ({ bookmarks, onDelete }) => {
  if (bookmarks.length === 0) {
    return (
      <ListContainer>
        <EmptyState
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <EmptyTitle>No bookmarks found</EmptyTitle>
          <EmptyText>Add your first bookmark to get started!</EmptyText>
        </EmptyState>
      </ListContainer>
    );
  }

  return (
    <ListContainer>
      <AnimatePresence>
        {bookmarks.map((bookmark) => (
          <BookmarkCard
            key={bookmark.id}
            bookmark={bookmark}
            onDelete={onDelete}
          />
        ))}
      </AnimatePresence>
    </ListContainer>
  );
};

export default BookmarkList;
