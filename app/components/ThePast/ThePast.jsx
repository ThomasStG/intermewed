"use client";
import { useState, useEffect } from "react";

export default function ThePast() {
  const [images, setImages] = useState([]);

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
          files.filter(
            (f) => f.type === "file" && /\.(jpe?g|png|webp|gif)$/i.test(f.name),
          ),
        );
      })
      .catch((err) => console.error("Could not load images", err));
  }, []);

  return (
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      {images.map((file) => (
        <img
          key={file.sha + file.name}
          src={file.download_url}
          alt={file.name}
          width={800}
          loading="lazy"
        />
      ))}
    </div>
  );
}
