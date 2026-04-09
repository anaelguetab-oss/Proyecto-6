const STORAGE_KEY = 'books'

export function loadBooks() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) {
    return []
  }

  try {
    return JSON.parse(stored)
  } catch (error) {
    console.warn('Error reading books from storage:', error)
    return []
  }
}

export function saveBooks(books) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(books))
}

export function addBook(book) {
  const books = loadBooks()
  books.push(book)
  saveBooks(books)
}

export function deleteBook(id) {
  const books = loadBooks().filter(book => book.id !== id)
  saveBooks(books)
}
