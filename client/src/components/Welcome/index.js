import React from "react";
import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <section>
      <div>
        Welcome to the Charisma Gallery (in React)!
        <br />
        <br />
        To see the visitor-facing views, please visit the links above!
        <br />
        <br />
        You can visit the About page to read about this project (more detail
        available on my GitHub page, above!).
        <br />
        <br />
        To experience all of the behind-the-scenes magic and see that which
        makes the Charisma Gallery unique,{" "}
        <span style={{ fontWeight: "bold" }}>
          <Link to="./admin/gallery">please visit the admin interface!</Link>
        </span>
      </div>
    </section>
  );
}
