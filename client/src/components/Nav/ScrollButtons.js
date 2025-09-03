import React, { useState, useEffect } from "react";

export default function ScrollButtons() {
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  useEffect(() => {
    function onScroll() {
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;
      const scrolledFromBottom = scrollHeight - scrollTop - clientHeight;

      setShowTop(scrollTop > 20);
      setShowBottom(scrolledFromBottom > 20);
    }

    window.addEventListener("scroll", onScroll);
    window.addEventListener("load", onScroll);

    // Delay initial check to after paint:
    setTimeout(onScroll, 100);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("load", onScroll);
    };
  }, []);

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toBottom() {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }

  return (
    <>
      {showBottom && (
        <button id="btmBtn" onClick={toBottom}>
          ⬇️
        </button>
      )}
      {showTop && (
        <button id="topBtn" onClick={toTop}>
          ⬆️
        </button>
      )}
    </>
  );
}
