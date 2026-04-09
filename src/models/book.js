export class Book {
  constructor({ id = Date.now(), title, author, category }) {
    this.id = id
    this.title = title
    this.author = author
    this.category = category
  }

  static validate(book) {
    return Boolean(book.title && book.author && book.category)
  }
}
