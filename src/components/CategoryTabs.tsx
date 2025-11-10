import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const TabsContainer = styled.div`
  display: flex;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background-color: #1e1e1e;
  border-bottom: 1px solid #333;
  overflow-x: auto;

  @media (max-width: 768px) {
    padding: 1rem;
    gap: 0.25rem;
  }
`;

const TabButton = styled(motion.button)<{ active: boolean }>`
  background-color: ${(props) => (props.active ? "#64b5f6" : "#2a2a2a")};
  color: ${(props) => (props.active ? "#121212" : "#ffffff")};
  padding: 0.5rem 1rem;
  border-radius: 6px;
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
  transition: all 0.3s ease;
  border: 1px solid ${(props) => (props.active ? "#64b5f6" : "#444")};

  &:hover {
    background-color: ${(props) => (props.active ? "#42a5f5" : "#3a3a3a")};
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 0.4rem 0.8rem;
    font-size: 0.8rem;
  }
`;

interface CategoryTabsProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <TabsContainer>
      {categories.map((category) => (
        <TabButton
          key={category}
          active={selectedCategory === category}
          onClick={() => onSelectCategory(category)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {category}
        </TabButton>
      ))}
    </TabsContainer>
  );
};

export default CategoryTabs;
