import React, { useState } from "react";
import { BookItem } from "./BookItem";

const INITIAL_BOOKS = [
  {
    id: 1,
    title: "Clean Code",
    description: "A handbook of agile software craftsmanship by Robert C. Martin.",
    imageUrl: "https://images-na.ssl-images-amazon.com/images/I/41xShlnTZTL._SX374_BO1,204,203,200_.jpg",
  },
  {
    id: 2,
    title: "The Pragmatic Programmer",
    description: "From Journeyman to Master. Practical tips for serious developers.",
    imageUrl: "",
  },
  {
    id: 3,
    title: "Refactoring",
    description: "",
    imageUrl: "https://example.com/invalid-url.jpg",
  },
];

export function BookList() {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [newTitle, setNewTitle] = useState("");
  const [newDescription, setNewDescription] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");
  const [error, setError] = useState("");

  const handleAddBook = (event) => {
    event.preventDefault();
    setError("");

    const trimmedTitle = newTitle.trim();
    if (!trimmedTitle) {
      setError("Title is required.");
      return;
    }

    const nextId = books.length > 0 ? Math.max(...books.map((b) => b.id)) + 1 : 1;

    const newBook = {
      id: nextId,
      title: trimmedTitle,
      description: newDescription.trim(),
      imageUrl: newImageUrl.trim(),
    };

    setBooks((prev) => [...prev, newBook]);
    setNewTitle("");
    setNewDescription("");
    setNewImageUrl("");
  };

  return (
    <section className="book-list">
      <header className="book-list__header">
        <h1>Book Library</h1>
        <p className="book-list__subtitle">
          A reusable component showcasing titles, descriptions, and images.
        </p>
      </header>

      <form className="book-list__form" onSubmit={handleAddBook} noValidate>
        <fieldset>
          <legend>Add a new book</legend>

          <div className="book-list__form-row">
            <label htmlFor="title">Title*</label>
            <input
              id="title"
              name="title"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
          </div>

          <div className="book-list__form-row">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              rows={3}
            />
          </div>

          <div className="book-list__form-row">
            <label htmlFor="imageUrl">Image URL</label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {error && <p className="book-list__error" role="alert">{error}</p>}

          <button type="submit" className="book-list__add-button">
            Add new item
          </button>
        </fieldset>
      </form>

      <div className="book-list__items" aria-live="polite">
        {books.map((book) => (
          <BookItem
            key={book.id}
            title={book.title}
            description={book.description}
            imageUrl={book.imageUrl}
          />
        ))}
      </div>
    </section>
  );
}
