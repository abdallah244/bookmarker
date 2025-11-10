# Dark Bookmarkr 🚀

**Dark Bookmarkr** is a sleek, modern, dark-themed **bookmark manager web app** built with **React + TypeScript + Vite**. Designed for both productivity and aesthetic appeal, it allows users to manage, categorize, and interact with bookmarks through an elegant, professional interface.

---

## 🔹 Features

- **Dark Mode UI**: Futuristic, modern, and visually appealing  
- **Hover Effects & Smooth Animations** using **Framer Motion**  
- **Add / Delete Bookmarks** via an animated modal  
- **Category Tabs** with animated switching  
- **Search Bar** with live filtering  
- **LocalStorage Integration** for persistent bookmark data  
- Fully **Responsive** (Desktop & Mobile)  
- Modular, **well-structured codebase** for scalability  
- Designed with **professional UX/UI principles**  

---

## 🔹 Tech Stack

- **React** (Functional Components + Hooks)  
- **TypeScript (.tsx)**  
- **Vite** for fast development & HMR  
- **Styled-Components / CSS Modules** for styling  
- **Framer Motion** for animations  
- **LocalStorage** for persistent bookmark data  
- ESLint configured for **strict TypeScript & React rules**  

---

## 🔹 Project Structure

src/
├── components/ # Reusable components (BookmarkCard, AddBookmarkModal, Header, CategoryTabs)
├── styles/ # CSS modules or global styled-components
├── utils/ # Helper functions (e.g., localStorage handlers)
├── data/ # Sample bookmark data
├── App.tsx # Main app layout & logic
└── main.tsx # Entry point
index.html # Vite HTML entry


---

## 🔹 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/dark-bookmarkr.git
cd dark-bookmarkr


npm install

npm run dev


Usage

Click the “+” button to add a new bookmark (title, URL, category)

Hover over bookmarks to see glowing animation effects

Use Category Tabs to filter bookmarks

Search bookmarks via the Search Bar

Bookmarks are saved automatically using LocalStorage


npm install eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser eslint-plugin-react-x eslint-plugin-react-dom --save-dev


// .eslintrc.js
module.exports = {
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },
  plugins: ['@typescript-eslint', 'react-x', 'react-dom'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-x/recommended-typescript',
    'plugin:react-dom/recommended',
  ],
  rules: {
    // Add project-specific lint rules here
  },
};

🔹 Professional Notes

Component-based design ensures reusability & maintainability

Separation of concerns: UI, logic, and styles are organized clearly

LocalStorage integration allows for data tracking and analysis

UX/UI designed for a dark, futuristic, and professional experience

Ready for production-level development and scalability

🔹 Future Enhancements

Add analytics to track user behavior and bookmark popularity

Drag-and-drop sorting of bookmarks

Light/Dark theme toggle

Cloud integration for cross-device sync

Advanced filtering & tag management

🔹 Contributing

Fork the repository

Create a feature branch (git checkout -b feature-name)

Commit your changes (git commit -m "Feature description")

Push to the branch (git push origin feature-name)

Open a Pull Request