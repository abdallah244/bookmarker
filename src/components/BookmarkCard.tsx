import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import type { Bookmark } from "../data/bookmarks";

const Card = styled(motion.div)`
  background-color: #2a2a2a;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  border: 1px solid #444;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.4);
    border-color: #64b5f6;
  }

  @media (max-width: 768px) {
    padding: 1rem;
  }
`;

const Title = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const Url = styled.a`
  display: block;
  color: #64b5f6;
  font-size: 0.9rem;
  margin-bottom: 0.75rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.3s ease;

  &:hover {
    color: #42a5f5;
  }
`;

const Category = styled.span`
  display: inline-block;
  background-color: #424242;
  color: #ffffff;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const DeleteButton = styled(motion.button)`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 50%;
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${Card}:hover & {
    opacity: 1;
  }

  &:hover {
    background-color: #b71c1c;
  }
`;

const CardWrapper = styled.div`
  position: relative;
`;

interface BookmarkCardProps {
  bookmark: Bookmark;
  onDelete: (id: string) => void;
}

const BookmarkCard: React.FC<BookmarkCardProps> = ({ bookmark, onDelete }) => {
  const handleCardClick = () => {
    window.open(bookmark.url, "_blank");
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(bookmark.id);
  };

  return (
    <CardWrapper>
      <Card
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        onClick={handleCardClick}
      >
        <Title>{bookmark.title}</Title>
        <Url href={bookmark.url} onClick={(e) => e.stopPropagation()}>
          {bookmark.url}
        </Url>
        <Category>{bookmark.category}</Category>
        <DeleteButton
          onClick={handleDeleteClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ×
        </DeleteButton>
      </Card>
    </CardWrapper>
  );
};

export default BookmarkCard;
