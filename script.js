const defaultBooks = [
  {
    id: 1,
    title: "The Alchemist",
    author: "Paulo Coelho",
    category: "Fiction",
    year: 1988,
    image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e",
    status: "Available",
    favorite: false,
  },

  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    year: 2018,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f",
    status: "Available",
    favorite: false,
  },

  {
    id: 3,
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Technology",
    year: 2008,
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
    status: "Borrowed",
    favorite: false,
  },

  {
    id: 4,
    title: "A Brief History of Time",
    author: "Stephen Hawking",
    category: "Science",
    year: 1988,
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765",
    status: "Available",
    favorite: false,
  },

  {
    id: 5,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    category: "Business",
    year: 2020,
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f",
    status: "Available",
    favorite: false,
  },

  {
    id: 6,
    title: "Think and Grow Rich",
    author: "Napoleon Hill",
    category: "Business",
    year: 1937,
    image: "https://images.unsplash.com/photo-1589998059171-988d887df646",
    status: "Borrowed",
    favorite: false,
  },

  {
    id: 7,
    title: "The Power of Now",
    author: "Eckhart Tolle",
    category: "Self Help",
    year: 1997,
    image: "https://images.unsplash.com/photo-1511108690759-009324a90311",
    status: "Available",
    favorite: false,
  },

  {
    id: 8,
    title: "JavaScript Guide",
    author: "David Flanagan",
    category: "Technology",
    year: 2020,
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d",
    status: "Available",
    favorite: false,
  },
];

let books = JSON.parse(localStorage.getItem("libraryBooks")) || defaultBooks;

const booksContainer = document.getElementById("booksContainer");

const searchInput = document.getElementById("searchInput");

const categoryFilter = document.getElementById("categoryFilter");

const statusFilter = document.getElementById("statusFilter");

const totalBooks = document.getElementById("totalBooks");

const availableBooks = document.getElementById("availableBooks");

const borrowedBooks = document.getElementById("borrowedBooks");

const favoriteBooks = document.getElementById("favoriteBooks");

const emptyMessage = document.getElementById("emptyMessage");

const bookModal = document.getElementById("bookModal");

const addBookBtn = document.getElementById("addBookBtn");

const closeModal = document.getElementById("closeModal");

const bookForm = document.getElementById("bookForm");

const themeBtn = document.getElementById("themeBtn");

const toast = document.getElementById("toast");

/* Display Books */

function displayBooks() {
  const search = searchInput.value.toLowerCase();

  const category = categoryFilter.value;

  const status = statusFilter.value;

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search) ||
      book.author.toLowerCase().includes(search);

    const matchesCategory = category === "All" || book.category === category;

    const matchesStatus = status === "All" || book.status === status;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  booksContainer.innerHTML = "";

  filteredBooks.forEach((book) => {
    const card = document.createElement("div");

    card.className = "book-card";

    card.innerHTML = `

            <img
                src="${book.image}"
                alt="${book.title}"
            >

            <div class="book-info">

                <span class="category">
                    ${book.category}
                </span>

                <h3>
                    ${book.title}
                </h3>

                <p class="author">
                    By ${book.author}
                </p>

                <p class="year">
                    Published: ${book.year}
                </p>

                <span class="book-status
                    ${book.status.toLowerCase()}">

                    ${book.status}

                </span>

                <div class="book-actions">

                    <button
                        class="borrow-btn"
                        onclick="toggleStatus(${book.id})"
                    >
                        ${
                          book.status === "Available"
                            ? "📖 Borrow"
                            : "↩️ Return"
                        }
                    </button>

                    <button
                        class="favorite-btn
                        ${book.favorite ? "active" : ""}"
                        onclick="toggleFavorite(${book.id})"
                    >
                        ${book.favorite ? "❤️" : "♡"}
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteBook(${book.id})"
                    >
                        🗑️
                    </button>

                </div>

            </div>

        `;

    booksContainer.appendChild(card);
  });

  emptyMessage.style.display = filteredBooks.length === 0 ? "block" : "none";

  updateStatistics();
}

/* Toggle Borrow / Return */

function toggleStatus(id) {
  const book = books.find((book) => book.id === id);

  if (!book) return;

  if (book.status === "Available") {
    book.status = "Borrowed";

    showToast(`"${book.title}" borrowed 📖`);
  } else {
    book.status = "Available";

    showToast(`"${book.title}" returned ✅`);
  }

  saveBooks();
}

/* Favorite */

function toggleFavorite(id) {
  const book = books.find((book) => book.id === id);

  if (!book) return;

  book.favorite = !book.favorite;

  showToast(book.favorite ? "Added to favorites ❤️" : "Removed from favorites");

  saveBooks();
}

/* Delete */

function deleteBook(id) {
  const book = books.find((book) => book.id === id);

  if (!book) return;

  const confirmDelete = confirm(`Delete "${book.title}"?`);

  if (!confirmDelete) return;

  books = books.filter((book) => book.id !== id);

  showToast("Book deleted successfully 🗑️");

  saveBooks();
}

/* Add Book Modal */

addBookBtn.addEventListener("click", () => {
  bookModal.classList.add("show");
});

closeModal.addEventListener("click", () => {
  bookModal.classList.remove("show");
});

bookModal.addEventListener("click", (event) => {
  if (event.target === bookModal) {
    bookModal.classList.remove("show");
  }
});

/* Add New Book */

bookForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const newBook = {
    id: Date.now(),

    title: document.getElementById("bookTitle").value.trim(),

    author: document.getElementById("bookAuthor").value.trim(),

    category: document.getElementById("bookCategory").value,

    year: document.getElementById("bookYear").value,

    image: document.getElementById("bookImage").value.trim(),

    status: "Available",

    favorite: false,
  };

  books.push(newBook);

  saveBooks();

  bookForm.reset();

  bookModal.classList.remove("show");

  showToast("New book added successfully! 📚");
});

/* Search */

searchInput.addEventListener("input", displayBooks);

/* Category Filter */

categoryFilter.addEventListener("change", displayBooks);

/* Status Filter */

statusFilter.addEventListener("change", displayBooks);

/* Save Books */

function saveBooks() {
  localStorage.setItem("libraryBooks", JSON.stringify(books));

  displayBooks();
}

/* Statistics */

function updateStatistics() {
  totalBooks.textContent = books.length;

  availableBooks.textContent = books.filter(
    (book) => book.status === "Available",
  ).length;

  borrowedBooks.textContent = books.filter(
    (book) => book.status === "Borrowed",
  ).length;

  favoriteBooks.textContent = books.filter((book) => book.favorite).length;
}

/* Dark Mode */

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const darkMode = document.body.classList.contains("dark");

  localStorage.setItem("libraryDarkMode", darkMode);

  themeBtn.textContent = darkMode ? "☀️" : "🌙";
});

/* Load Dark Mode */

if (localStorage.getItem("libraryDarkMode") === "true") {
  document.body.classList.add("dark");

  themeBtn.textContent = "☀️";
}

/* Toast */

function showToast(message) {
  toast.textContent = message;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

/* Initial Load */

displayBooks();
