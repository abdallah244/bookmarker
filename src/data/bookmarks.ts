export interface Bookmark {
  id: string;
  title: string;
  url: string;
  category: string;
}

export const sampleBookmarks: Bookmark[] = [
  {
    id: "1",
    title: "React Documentation",
    url: "https://reactjs.org/docs",
    category: "Development",
  },
  {
    id: "2",
    title: "TypeScript Handbook",
    url: "https://www.typescriptlang.org/docs",
    category: "Development",
  },
  {
    id: "3",
    title: "MDN Web Docs",
    url: "https://developer.mozilla.org",
    category: "Reference",
  },
  {
    id: "4",
    title: "GitHub",
    url: "https://github.com",
    category: "Tools",
  },
  {
    id: "5",
    title: "Stack Overflow",
    url: "https://stackoverflow.com",
    category: "Community",
  },
];
