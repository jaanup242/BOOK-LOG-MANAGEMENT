import { Link } from "react-router-dom";
import { useState } from "react";

function Books({ books, setBooks, darkMode }) {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [search, setSearch] = useState("");

  /* Add Book */

  const addBook = () => {

    if(title !== "" && author !== ""){

      const newBook = {
        id: Date.now(),

        title: title,
        author: author,

        progress: 0,

        review: "",

        favorite: false
      };

      setBooks([...books, newBook]);

      setTitle("");
      setAuthor("");

    }

  };

  /* Delete */

  const deleteBook = (id) => {

    const updatedBooks =
      books.filter((book) => book.id !== id);

    setBooks(updatedBooks);

  };

  /* Favorite */

  const toggleFavorite = (id) => {

    const updatedBooks = books.map((book) =>

      book.id === id
      ? {
          ...book,
          favorite: !book.favorite
        }
      : book

    );

    setBooks(updatedBooks);

  };

  /* Review */

  const addReview = (id, text) => {

    const updatedBooks = books.map((book) =>

      book.id === id
      ? {
          ...book,
          review: text
        }
      : book

    );

    setBooks(updatedBooks);

  };

  /* Search */

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (

    <div
      style={{
        padding:"30px",
        minHeight:"100vh",

        background: darkMode
        ? "#111827"
        : "linear-gradient(135deg,#c4b5fd,#ddd6fe,#ede9fe)",

        color: darkMode ? "white" : "black"
      }}
    >

      <Link
        to="/dashboard"
        style={{
          color: darkMode ? "white" : "#4338ca"
        }}
      >
        ← Back to Dashboard
      </Link>

      {/* Banner */}

      <div
        style={{
          background:
          "linear-gradient(135deg,#7c3aed,#4338ca)",

          color:"white",
          padding:"35px",
          borderRadius:"25px",
          marginTop:"20px"
        }}
      >

        <h1>📚 My Books</h1>

        <p style={{marginTop:"10px"}}>
          Manage your complete reading collection.
        </p>

      </div>

      {/* Search */}

      <input
        type="text"
        placeholder="🔍 Search books..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}

        style={{
          marginTop:"30px",
          padding:"15px",
          width:"100%",
          borderRadius:"14px",
          border:"none",
          outline:"none"
        }}
      />

      {/* Add Book */}

      <div
        style={{
          background: darkMode ? "#1f2937" : "white",
          padding:"25px",
          borderRadius:"20px",
          marginTop:"30px"
        }}
      >

        <h2>Add New Book</h2>

        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={addBook}
          style={buttonStyle}
        >

          Add Book

        </button>

      </div>

      {/* Books */}

      <div style={{marginTop:"40px"}}>

        {filteredBooks.map((book) => (

          <div
            key={book.id}
            style={{
              background:
              darkMode ? "#1f2937" : "white",

              padding:"25px",
              marginBottom:"25px",
              borderRadius:"22px",

              boxShadow:
              "0 8px 20px rgba(0,0,0,0.08)"
            }}
          >

            {/* Top */}

            <div
              style={{
                display:"flex",
                justifyContent:"space-between",
                alignItems:"center",
                flexWrap:"wrap",
                gap:"10px"
              }}
            >

              <h2 style={{color:"#7c3aed"}}>

                {book.favorite ? "⭐" : "📖"}

                {" "}

                {book.title}

              </h2>

              <button
                onClick={() =>
                  toggleFavorite(book.id)
                }

                style={{
                  background:"#facc15",
                  border:"none",
                  padding:"8px 12px",
                  borderRadius:"8px",
                  cursor:"pointer",
                  fontSize:"13px",
                  width:"120px"
                }}
              >

                ⭐ Favorite

              </button>

            </div>

            <p style={{marginTop:"12px"}}>
              ✍ Author: {book.author}
            </p>

            <p style={{marginTop:"12px"}}>
              📈 Progress: {book.progress}%
            </p>

            {/* Review */}

            <textarea
              placeholder="Write your review..."
              value={book.review}

              onChange={(e) =>
                addReview(book.id, e.target.value)
              }

              style={{
                width:"100%",
                marginTop:"18px",
                padding:"15px",
                borderRadius:"14px",
                border:"1px solid #ccc",
                minHeight:"100px"
              }}
            >

            </textarea>

            {/* Delete */}

            <button
              onClick={() =>
                deleteBook(book.id)
              }

              style={{
                marginTop:"20px",
                background:"#ef4444",
                color:"white",
                border:"none",
                padding:"10px 14px",
                borderRadius:"10px",
                cursor:"pointer",
                fontSize:"13px",
                width:"140px"
              }}
            >

              🗑 Delete Book

            </button>

          </div>

        ))}

      </div>

    </div>

  );
}

const inputStyle = {
  padding:"14px",
  width:"250px",
  marginTop:"20px",
  marginRight:"10px",
  borderRadius:"12px",
  border:"1px solid #ccc"
};

const buttonStyle = {
  padding:"14px 22px",

  background:
  "linear-gradient(135deg,#7c3aed,#4338ca)",

  color:"white",
  border:"none",
  borderRadius:"12px",
  cursor:"pointer"
};

export default Books;