import React from 'react'
import SingleCard from './SIngleCard'

const cardInfo = [
  {
    "id": 1,
    "heading": "Getting Started with React",
    "para": "Learn the basics of React and how components, props, and state work together.",
    "image": "https://picsum.photos/300/200?random=1"
  },
  {
    "id": 2,
    "heading": "Understanding JavaScript ES6",
    "para": "Modern ES6+ features make JavaScript cleaner and more powerful for developers.",
    "image": "https://picsum.photos/300/200?random=2"
  },
  {
    "id": 3,
    "heading": "Mastering CSS Flexbox",
    "para": "Flexbox is a one-dimensional layout system that helps design responsive layouts.",
    "image": "https://picsum.photos/300/200?random=3"
  },
  {
    "id": 4,
    "heading": "Async Programming in JS",
    "para": "Promises and async/await simplify handling asynchronous tasks in JavaScript.",
    "image": "https://picsum.photos/300/200?random=4"
  },
  {
    "id": 5,
    "heading": "Node.js Introduction",
    "para": "Node.js allows you to run JavaScript on the server and build scalable applications.",
    "image": "https://picsum.photos/300/200?random=5"
  },
  {
    "id": 6,
    "heading": "Working with APIs",
    "para": "APIs connect applications, enabling data sharing between services and systems.",
    "image": "https://picsum.photos/300/200?random=6"
  },
  {
    "id": 7,
    "heading": "Database Basics",
    "para": "Databases store and organize data, with SQL and NoSQL as common types.",
    "image": "https://picsum.photos/300/200?random=7"
  },
  {
    "id": 8,
    "heading": "Version Control with Git",
    "para": "Git helps track changes, collaborate, and manage code effectively.",
    "image": "https://picsum.photos/300/200?random=8"
  },
  {
    "id": 9,
    "heading": "UI/UX Fundamentals",
    "para": "A good design improves usability, accessibility, and overall user satisfaction.",
    "image": "https://picsum.photos/300/200?random=9"
  },
  {
    "id": 10,
    "heading": "Responsive Web Design",
    "para": "Make websites adapt smoothly across desktops, tablets, and mobile devices.",
    "image": "https://picsum.photos/300/200?random=10"
  },
  {
    "id": 11,
    "heading": "Introduction to Tailwind CSS",
    "para": "Tailwind CSS is a utility-first framework that speeds up UI development.",
    "image": "https://picsum.photos/300/200?random=11"
  },
  {
    "id": 12,
    "heading": "State Management",
    "para": "Managing application state is key to predictable and scalable front-end apps.",
    "image": "https://picsum.photos/300/200?random=12"
  },
  {
    "id": 13,
    "heading": "JavaScript DOM Manipulation",
    "para": "Learn how to dynamically update HTML and CSS using the DOM API.",
    "image": "https://picsum.photos/300/200?random=13"
  },
  {
    "id": 14,
    "heading": "React Hooks Overview",
    "para": "Hooks like useState and useEffect simplify state and lifecycle management.",
    "image": "https://picsum.photos/300/200?random=14"
  },
  {
    "id": 15,
    "heading": "REST vs GraphQL",
    "para": "Understand the difference between RESTful APIs and GraphQL queries.",
    "image": "https://picsum.photos/300/200?random=15"
  },
  {
    "id": 16,
    "heading": "Debugging in Chrome DevTools",
    "para": "Use DevTools to inspect, debug, and optimize web applications effectively.",
    "image": "https://picsum.photos/300/200?random=16"
  },
  {
    "id": 17,
    "heading": "Introduction to TypeScript",
    "para": "TypeScript adds type safety and better tooling support to JavaScript projects.",
    "image": "https://picsum.photos/300/200?random=17"
  },
  {
    "id": 18,
    "heading": "Authentication Basics",
    "para": "Learn how login systems work using sessions, cookies, and JWTs.",
    "image": "https://picsum.photos/300/200?random=18"
  },
  {
    "id": 19,
    "heading": "Deployment with Vercel",
    "para": "Vercel makes it easy to deploy and scale modern front-end applications.",
    "image": "https://picsum.photos/300/200?random=19"
  },
  {
    "id": 20,
    "heading": "Performance Optimization",
    "para": "Techniques like lazy loading and caching improve website performance.",
    "image": "https://picsum.photos/300/200?random=20"
  }
]



function CardCoponent() {
  return (
    <>
        <h1 className='text-6xl text-center text-white font-900 bg-[black] px-[10px] py-[5px]'>Card Component</h1>
        <div className='flex gap-[10px] flex-wrap max-w-[1200px] justify-center m-auto mt-[20px]'>
          {cardInfo.map((cards, index)=>(
            <SingleCard key={index} cardHeading={cards.heading} cardPera={cards.para} cardThumb={cards.image} />
          ))}
          
          
        </div>
    </>
  )
}

export default CardCoponent