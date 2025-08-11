class Book {
    id: number;
    title: string;
    author: string;
    stock: number;
    status: string;

    constructor(id: number, title: string, author: string, stock: number, status = "Còn sẵn") {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member {
    id: number;
    name: string;
    contact: string;
    lendedBooks: LendedBook[];
    status: string;
    constructor(id: number, name: string, contact: string, status = "Đang hoạt động") {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.lendedBooks = []; 
        this.status = status;
    }
}

class LendedBook {
    memberId: number;
    bookId: number;
    dueDate: Date;

    constructor(memberId: number, bookId: number, dueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
class Library {
    books: Book[];
    members: Member[];
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book: Book) {
        this.books.push(book);
    }
    showBooks() {
        console.log("📚 Danh sách sách trong thư viện:");
        this.books.forEach(book => {
            console.log(`ID: ${book.id} | Tên: ${book.title} | Tác giả: ${book.author} | SL: ${book.stock} | Tình trạng: ${book.status}`);
        });
    }
}

const myLibrary = new Library();
const book1 = new Book(1, "Lập trình JavaScript", "Nguyễn Văn A", 5);
const book2 = new Book(2, "Học Python", "Trần Văn B", 3, "Còn sẵn");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.showBooks();
