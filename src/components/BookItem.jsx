import React, { useState } from "react";

const PLACEHOLDER_TEXT = "Image not available";

export function BookItem({ title, description, imageUrl }) {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(true);
  const [imageHasError, setImageHasError] = useState(false);

  const hasDescription = typeof description === "string" && description.trim().length > 0;
  const hasImage = typeof imageUrl === "string" && imageUrl.trim().length > 0 && !imageHasError;

  const descriptionId = `book-description-${title.replace(/\s+/g, "-").toLowerCase()}`;

  const handleToggle = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  const handleImageError = () => {
    setImageHasError(true);
  };

  return (
    <article className="book-item">
      <div className="book-item__image-wrapper">
        {hasImage ? (
          <img
            src={imageUrl}
            alt={`Cover for ${title}`}
            className="book-item__image"
            onError={handleImageError}
          />
        ) : (
          <div className="book-item__image-placeholder" aria-hidden="true">
            {PLACEHOLDER_TEXT}
          </div>
        )}
      </div>

      <div className="book-item__content">
        <h2 className="book-item__title">{title}</h2>

        {hasDescription && (
          <>
            <button
              type="button"
              className="book-item__toggle"
              onClick={handleToggle}
              aria-expanded={isDescriptionVisible}
              aria-controls={descriptionId}
            >
              {isDescriptionVisible ? "Hide description" : "Show description"}
            </button>

            {isDescriptionVisible && (
              <p id={descriptionId} className="book-item__description">
                {description}
              </p>
            )}
          </>
        )}

        {!hasDescription && (
          <p className="book-item__description book-item__description--muted">
            No description provided.
          </p>
        )}
      </div>
    </article>
  );
}
