# Frontend Mentor - Article preview component solution

This is a solution to the [Article preview component challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/article-preview-component-dYBN_pYFT). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Article preview component solution](#frontend-mentor---article-preview-component-solution)
  - [Table of contents](#table-of-contents)
  - [Overview](#overview)
    - [The challenge](#the-challenge)
    - [Screenshot](#screenshot)
    - [Links](#links)
  - [My process](#my-process)
    - [Built with](#built-with)
    - [What I learned](#what-i-learned)
    - [Continued development](#continued-development)
    - [Useful resources](#useful-resources)
  - [Author](#author)
  - [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the component depending on their device's screen size
- See the social media share links when they click the share icon

### Screenshot

![](./public/screenshot.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/JohnsonWalker-cmd/article-preview_component)
- Live Site URL: [Live Demo](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Frontend build tool
- [TailwindCSS](https://tailwindcss.com/) - For styles

### What I learned

During this project, I focused on creating a responsive and interactive article preview component. Some key learnings include:

- Implementing a share functionality with React state management
- Creating responsive layouts with Tailwind CSS
- Building a mobile-first design approach
- Using Vite for a modern development environment

Example of the share functionality implementation:

```jsx
const [isSharing, setIsSharing] = useState(false);

const toggleShare = () => {
  setIsSharing(!isSharing);
};
```

### Continued development

Areas I want to focus on in future projects:

- Advanced React patterns and hooks
- Animation and transitions
- Accessibility improvements
- Performance optimization

### Useful resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs) - Comprehensive guide for styling with Tailwind
- [React Documentation](https://react.dev) - Helpful for component structure and state management
- [Vite Documentation](https://vitejs.dev/guide/) - Great resource for understanding the build process

## Author

- Frontend Mentor - [@JohnsonWalker-cmd](https://www.frontendmentor.io/profile/JohnsonWalker-cmd)
- GitHub - [JohnsonWalker-cmd](https://github.com/JohnsonWalker-cmd)

## Acknowledgments

Thanks to Frontend Mentor for providing this challenge and helping developers improve their coding skills through practical projects.
