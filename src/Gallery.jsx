import React, { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from "react-icons/fi";

const images = [
  "222.png",
  "02.png",
  "23.png",
  "24.png",
  "01.jpg",
  "22.png",
  "kfkf.png",
  "3.JPG",
  "4.webp",
  "18.jpg",
  "5.webp",
  "6.JPG",
  "7.jpg",
  "8.jpg",
  "17.jpg",
  "2.jpg",
  "11.png",
  "12.jpg",
  "20.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
];

const imageUrl = (name) => `${process.env.PUBLIC_URL || ""}/images/works/${name}`;

export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [active, setActive] = useState(0);
  const dialog = useRef(null);
  const opener = useRef(null);
  const visible = showAll ? images : images.slice(0, 5);

  function openArtwork(index, event) {
    opener.current = event.currentTarget;
    setActive(index);
    dialog.current.showModal();
  }

  function move(step) {
    setActive((current) => (current + step + visible.length) % visible.length);
  }

  function handleDialogKeys(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <div id="section-four">
      <div className="gallery-grid" id="gallery-items">
        {visible.map((image, index) => (
          <button key={image} className="gallery-item" type="button" onClick={(event) => openArtwork(index, event)} aria-label={`Enlarge artwork ${index + 1}`}>
            <img src={imageUrl(image)} alt="" loading="lazy" />
            <span aria-hidden="true"><FiMaximize2 /></span>
          </button>
        ))}
      </div>
      <button className="button secondary gallery-toggle" type="button" aria-controls="gallery-items" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
        {showAll ? "Show fewer works" : "View all works"}
      </button>
      <dialog className="art-dialog" ref={dialog} aria-label="Artwork viewer" onKeyDown={handleDialogKeys} onClose={() => opener.current?.focus()} onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current.close();
      }}>
        <div className="art-viewer">
          <div className="art-toolbar">
            <span aria-live="polite">Artwork {active + 1} of {visible.length}</span>
            <button type="button" aria-label="Close artwork viewer" onClick={() => dialog.current.close()}><FiX /></button>
          </div>
          <img src={imageUrl(visible[active])} alt={`Portfolio artwork ${active + 1}`} loading="lazy" />
          <div className="art-controls">
            <button type="button" onClick={() => move(-1)}><FiChevronLeft aria-hidden="true" /> Previous</button>
            <button type="button" onClick={() => move(1)}>Next <FiChevronRight aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
