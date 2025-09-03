import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {
  ApolloProvider,
  ApolloClient,
  InMemoryCache,
  createHttpLink,
} from "@apollo/client";

import PageTitleSetter from "./components/PageTitleSetter";
import BodyIDSetter from "./components/BodyIDSetter";
import Nav from "./components/Nav";
import Welcome from "./components/Welcome";
import About from "./components/About";
import Gallery from "./components/Gallery";
import NewWorksForm from "./components/NewWorksForm";
import Footer from "./components/Footer";
import "./App.css";

const httpLink = createHttpLink({
  uri: "http://joegallina.com/graphql",
});

const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});

export default function App() {
  const [navCategories] = useState([
    {
      name: "About",
      url: "/about",
      id: "about",
    },
    {
      name: "Gallery",
      url: "/gallery",
      id: "works",
    },
    {
      name: "Admin",
      url: "/admin",
      id: "admin",
    },
  ]);

  const [currentCategory, setCurrentCategory] = useState(navCategories[0]);

  return (
    <ApolloProvider client={client}>
      <Router>
        <PageTitleSetter navCategories={navCategories} />
        <BodyIDSetter navCategories={navCategories} />

        <main className="main">
          <Nav
            navCategories={navCategories}
            setCurrentCategory={setCurrentCategory}
            currentCategory={currentCategory}
          />
          <Routes>
            <Route path="/" element={<Welcome />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/admin" element={<NewWorksForm />} />
          </Routes>
        </main>
        <Footer />
      </Router>
    </ApolloProvider>
  );
}
