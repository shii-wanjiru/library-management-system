const booksGrid = document.getElementById('booksGrid');
const statusEl = document.getElementById('status');
const searchInput = document.getElementById('searchInput');
const apiUrlInput = document.getElementById('apiUrl');

let allBooks = [];

function getBaseUrl() {
  return apiUrlInput.value.trim().replace(/\/$/, '');
}

async function loadBooks() {
  booksGrid.innerHTML = '';
  statusEl.textContent = 'Loading books...';
  try {
    const res = await fetch(`${getBaseUrl()}/books`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const data = await res.json();
    allBooks = Array.isArray(data) ? data : (data.data || data.books || []);
    if (allBooks.length === 0) {
      statusEl.textContent = 'No books found. Mock is running but returned empty.';
      return;
    }
    statusEl.textContent = `Found ${allBooks.length} books`;
    renderBooks(allBooks);
  } catch (err) {
    statusEl.textContent = `Error: ${err.message}. Is Prism running on port 4010?`;
  }
}

function renderBooks(books) {
  booksGrid.innerHTML = '';
  books.forEach(book => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <h3>${book.title || 'Untitled'}</h3>
      <p><b>Author:</b> ${book.author || book.authors?.[0]?.name || 'Unknown'}</p>
      <p><b>ISBN:</b> ${book.isbn || '-'}</p>
      <p><b>Status:</b> <span class="badge">${book.status || book.availability || 'Available'}</span></p>
    `;
    booksGrid.appendChild(card);
  });
}

function searchBooks() {
  const q = searchInput.value.toLowerCase();
  const filtered = allBooks.filter(b =>
    (b.title || '').toLowerCase().includes(q) ||
    (b.author || '').toLowerCase().includes(q)
  );
  statusEl.textContent = `Showing ${filtered.length} of ${allBooks.length} books`;
  renderBooks(filtered);
}

document.getElementById('loadBtn').addEventListener('click', loadBooks);
document.getElementById('searchBtn').addEventListener('click', searchBooks);
document.getElementById('resetBtn').addEventListener('click', () => {
  searchInput.value = '';
  renderBooks(allBooks);
});

loadBooks();