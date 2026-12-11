const SAMPLE_BOOKS = [
  { title: "Introduction to Computer Science", author: "John Kamau", isbn: "978-9966-01-001", status: "Available" },
  { title: "Data Structures and Algorithms", author: "Mary Wanjiru", isbn: "978-9966-01-002", status: "Available" },
  { title: "Database Management Systems", author: "Peter Otieno", isbn: "978-9966-01-003", status: "Borrowed" },
  { title: "Web Development with HTML & JS", author: "Sarah Njeri", isbn: "978-9966-01-004", status: "Available" },
  { title: "Operating Systems Concepts", author: "David Kiprop", isbn: "978-9966-01-005", status: "Available" },
  { title: "Kiswahili Fasihi", author: "Grace Achieng", isbn: "978-9966-01-006", status: "Borrowed" }
];

let allBooks = [];
const booksGrid = document.getElementById('booksGrid');
const statusEl = document.getElementById('status');
const searchInput = document.getElementById('searchInput');
const loadBtn = document.getElementById('loadBooksBtn');

function getBaseUrl() {
  return "http://localhost:4010";
}

function renderBooks(list) {
  if (!booksGrid) return;
  if (list.length === 0) {
    booksGrid.innerHTML = '<p>No books found.</p>';
    return;
  }
  booksGrid.innerHTML = list.map(b => `
    <div class="book-card" style="border:1px solid #ddd; padding:12px; border-radius:8px; margin:8px 0;">
      <h3>${b.title}</h3>
      <p><strong>Author:</strong> ${b.author}</p>
      <p><strong>ISBN:</strong> ${b.isbn}</p>
      <p><strong>Status:</strong> ${b.status || 'Available'}</p>
    </div>
  `).join('');
}

async function loadBooks() {
  if (booksGrid) booksGrid.innerHTML = '';
  if (statusEl) statusEl.textContent = 'Loading books...';
  try {
    const res = await fetch(`${getBaseUrl()}/books`);
    if (!res.ok) throw new Error(`Server returned ${res.status}`);
    const data = await res.json();
    allBooks = Array.isArray(data) ? data : (data.data || data.books || []);
    if (allBooks.length === 0) throw new Error('Empty from mock');
    if (statusEl) statusEl.textContent = `Found ${allBooks.length} books (from API mock)`;
    renderBooks(allBooks);
  } catch (err) {
    console.log('Using local mock data:', err.message);
    allBooks = SAMPLE_BOOKS;
    if (statusEl) statusEl.textContent = `Found ${allBooks.length} books (local mock - Prism blocked by npm ECOMPROMISED)`;
    renderBooks(allBooks);
  }
}

if (loadBtn) loadBtn.addEventListener('click', loadBooks);
if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = allBooks.filter(b =>
      b.title.toLowerCase().includes(q) ||
      b.author.toLowerCase().includes(q) ||
      b.isbn.toLowerCase().includes(q)
    );
    renderBooks(filtered);
  });
}

// Auto-load so you don't need to click
loadBooks();
