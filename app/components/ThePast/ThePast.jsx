"use client";
import { useState, useEffect } from "react";
import "./ThePast.css";

export default function ThePast() {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    fetch(
      "https://api.github.com/repos/ThomasStG/intermewed/contents/newsletter",
    )
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        console.log(res);
        return res.json();
      })
      .then((files) => {
        setImages(
          files
            .filter(
              (f) =>
                f.type === "file" && /\.(jpe?g|png|webp|gif)$/i.test(f.name),
            )
            .sort((a, b) =>
              b.name.localeCompare(a.name, undefined, { numeric: true }),
            ),
        );
      })
      .catch((err) => console.error("Could not load images", err));
  }, []);

  if (images.length === 0) return <p>No newsletters to show yet.</p>;

  const file = images[index];
  const isNewest = index === 0;
  const isOldest = index === images.length - 1;

  return (
    <div className="slideshow-container">
      <div className="numbertext">
        {images.length - index} / {images.length}
      </div>
      <img src={file.download_url} alt={file.name} />
      <button
        className="prev"
        onClick={() => setIndex(index + 1)}
        disabled={isOldest}
        aria-label="Older newsletter"
      >
        ❮
      </button>
      <button
        className="next"
        onClick={() => setIndex(index - 1)}
        disabled={isNewest}
        aria-label="Newer newsletter"
      >
        ❯
      </button>
    </div>
  );
}
