import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Posts from "./components/my_posts";
import My_posts from "./components/My_posts";

// Change this to the name of the logged-in user
const CURRENT_USER = "Anna Kowalska";

const posts = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "Anna Kowalska",
    date: "January 5, 2026",
    excerpt: "A beginner-friendly introduction to components, props and state.",
    status: "published",
  },
  {
    id: 2,
    title: "Why Tailwind Is Worth Learning",
    author: "Tomasz Nowak",
    date: "January 12, 2026",
    excerpt: "How utility-first CSS can speed up your layouts and keep your code clean.",
    status: "published",
  },
  {
    id: 3,
    title: "Understanding the useEffect Hook",
    author: "Maria Lewandowska",
    date: "January 20, 2026",
    excerpt: "When to use useEffect, how dependency arrays work and common pitfalls.",
    status: "published",
  },
  {
    id: 4,
    title: "Building Responsive Layouts",
    author: "Anna Kowalska",
    date: "February 2, 2026",
    excerpt: "Practical tips for making your pages look good on phones and desktops.",
    status: "draft",
  },
  {
    id: 5,
    title: "Introduction to REST APIs",
    author: "Ewa Zielińska",
    date: "February 14, 2026",
    excerpt: "What REST APIs are, how HTTP methods map to actions and how to call one.",
    status: "published",
  },
  {
    id: 6,
    title: "Organising Your React Project",
    author: "Anna Kowalska",
    date: "March 1, 2026",
    excerpt: "A simple folder structure that keeps components, pages and utilities easy to find.",
    status: "published",
  },
];

function Home() {
  return (
    <section>
      <h1>Welcome to Blog craft</h1>
      <p>Read the latest posts in the blog feed, or go to your own posts.</p>
    </section>
  );
}

function About() {
  return (
    <section>
      <h1>About</h1>
      <p>Blog craft is a place to share what you learn about building for the web.</p>
    </section>
  );
}

function BlogFeed({ posts }) {
  return (
    <section>
      <h1>Blog feed</h1>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          title={post.title}
          author={post.author}
          date={post.date}
          excerpt={post.excerpt}
        />
      ))}
    </section>
  );
}

function MyPosts({ posts, currentUser }) {
  const myPosts = posts.filter((post) => post.author === currentUser);
  const published = myPosts.filter((post) => post.status === "published");
  const drafts = myPosts.filter((post) => post.status === "draft");

  return (
    <section>
      <h1>Posts</h1>

      <h2>My posts</h2>
      {published.length === 0 && <p>You have no published posts.</p>}
      {published.map((post) => (
        <My_posts key={post.id} title={post.title} date={post.date} status={post.status} />
      ))}

      <h2>Drafts</h2>
      {drafts.length === 0 && <p>You have no drafts.</p>}
      {drafts.map((post) => (
        <My_posts key={post.id} title={post.title} date={post.date} status={post.status} />
      ))}
    </section>
  );
}

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  function handleSignIn() {
    if (email === "" || password === "") {
      setMessage("Please enter your email and password.");
    } else {
      setMessage(`Signed in as ${email}`);
    }
  }

  return (
    <section>
      <h1>Sign in</h1>
      <div>
        <label>
          Email <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
      </div>
      <div>
        <label>
          Password <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
      </div>
      <button onClick={handleSignIn}>Sign in</button>
      {message && <p>{message}</p>}
    </section>
  );
}

function App() {
  const publishedPosts = posts.filter((post) => post.status === "published");

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/blog-feed" element={<BlogFeed posts={publishedPosts} />} />
          <Route path="/about" element={<About />} />
          <Route path="/posts" element={<MyPosts posts={posts} currentUser={CURRENT_USER} />} />
          <Route path="/sign-in" element={<SignIn />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;