import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <br />
        <br />
        &copy;{" "}
        <a
          href="http://joegallina.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Joe Gallina
        </a>
        <br />
        Not affiliated with any similarly-named web presence or organization.
        <br />
        Thanks to{" "}
        <a href="http://placehold.co" target="_blank" rel="noopener noreferrer">
          Placehold.co
        </a>{" "}
        for the images.
      </div>
    </footer>
  );
}
