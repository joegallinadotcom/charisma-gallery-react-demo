import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import PageTitleSetter from "./components/PageTitleSetter";
import BodyIDSetter from "./components/BodyIDSetter";
// import Login from "./components/Login";
import Logout from "./components/Logout";
import Nav from "./components/Nav";
import Welcome from "./components/Welcome";
import About from "./components/About";
import Gallery from "./components/Gallery";
import GalleryID from "./components/Gallery/id.js";
// import ProtectedRoute from "./components/RouteWrapper";
import AdminAbout from "./components/Admin/About";
import AdminGallery from "./components/Admin/Gallery";
import Modal from "./components/Modal";
import Footer from "./components/Footer";
import NoMatch from "./components/NoMatch";
import "./App.css";

export default function App() {
  const [navCategories] = useState([
    { name: "About", url: "/about", id: "about" },
    { name: "Gallery", url: "/gallery", id: "works" },
  ]);

  const [currentCategory, setCurrentCategory] = useState(navCategories[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({
    contentMessage: "",
    contentCancel: "",
    contentConfirmation: "",
    onConfirm: null,
  });

  const openModal = ({
    contentMessage,
    contentCancel = "",
    contentConfirmation = "",
    onConfirm = null,
  }) => {
    setModalData({
      contentMessage,
      contentCancel,
      contentConfirmation,
      onConfirm,
    });
    setIsModalOpen(true);
  };

  const closeModal = (confirmed) => {
    setIsModalOpen(false);

    if (confirmed && typeof modalData.onConfirm === "function") {
      modalData.onConfirm();
    }
  };
  return (
    <Router basename="/portfolio/charisma-react">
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
          {/*<Route path="/login" element={<Login />} />*/}
          <Route path="/logout" element={<Logout />} />
          <Route path="/about" element={<About />} />
          <Route path="/gallery/by/year/:year" element={<Gallery />} />
          <Route path="/gallery/by/:category" element={<Gallery />} />
          <Route path="/gallery/:id" element={<GalleryID />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route
            path="/admin/about"
            element={<AdminAbout openModal={openModal} />}
          />
          <Route
            path="/admin/gallery/by/year/:year"
            element={<AdminGallery openModal={openModal} />}
          />
          <Route
            path="/admin/gallery/by/:category"
            element={<AdminGallery openModal={openModal} />}
          />
          <Route
            path="/admin/gallery"
            element={<AdminGallery openModal={openModal} />}
          />
          <Route path="*" element={<NoMatch />} />
        </Routes>
      </main>
      {isModalOpen && (
        <Modal
          contentMessage={modalData.contentMessage}
          contentCancel={modalData.contentCancel}
          contentConfirmation={modalData.contentConfirmation}
          onClose={closeModal}
        />
      )}
      <Footer />
    </Router>
  );
}
