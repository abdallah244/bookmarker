import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem 2rem;
  background-color: #1e1e1e;
  border-bottom: 1px solid #333;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    padding: 1rem;
    flex-direction: column;
    gap: 1rem;
  }
`;

const Title = styled.h1`
  font-size: 2rem;
  font-weight: 700;
  color: #64b5f6;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`;

const AddButton = styled(motion.button)`
  background: linear-gradient(135deg, #64b5f6, #42a5f5);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(100, 181, 246, 0.3);

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(100, 181, 246, 0.4);
  }

  @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
`;

interface HeaderProps {
  onAddBookmark: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAddBookmark }) => {
  return (
    <HeaderContainer>
      <Title>Bookmarker</Title>
      <AddButton
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAddBookmark}
      >
        Add Bookmark
      </AddButton>
    </HeaderContainer>
  );
};

export default Header;
