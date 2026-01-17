import express, { Request, Response } from 'express';

const app = express();
app.set('json spaces', 2);
app.use(express.static('public'));
const port = 3000;

app.put('/api/books/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string); 
    const index = books.findIndex(b => b.BookID === id); 

    if (index !== -1) {
        books[index] = {
            ...books[index],
            ...req.body };
        res.json({ message: "แก้ไขข้อมูลสำเร็จ", data: books[index] });
    } else {
        res.status(404).json({ message: "ไม่พบหนังสือรหัสนี้" });
    }
});

app.delete('/api/books/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id as string);
    const index = books.findIndex(b => b.BookID === id);

    if (index !== -1) {
        const deletedBook = books.splice(index, 1);
        res.json({ message: "ลบหนังสือสำเร็จ", data: deletedBook[0] });
    } else {
        res.status(404).json({ message: "ไม่พบหนังสือรหัสนี้" });
    }
});
  


app.use(express.json());

interface LibraryBook {
    BookID: number;
    Title: string;
    ISBN: string;
    YearPublished: number;
    Category: string;
}

let books: LibraryBook[] = [
    { BookID: 1, Title: "Basic TypeScript", ISBN: "123-456", YearPublished: 2024, Category: "Education" }
];


app.get('/api/books', (req: Request, res: Response) => {
    res.json(books);
});

app.post('/api/books', (req: Request, res: Response) => {
    const newBook: LibraryBook = {
        BookID: books.length + 1, 
        Title: req.body.Title,
        ISBN: req.body.ISBN,
        YearPublished: req.body.YearPublished,
        Category: req.body.Category
    };
    
    books.push(newBook); 
    res.status(201).json({ message: "เพิ่มหนังสือสำเร็จ", data: newBook });
});


app.set('json spaces', 2);

app.listen(port, () => {
    console.log(`http://localhost:${port}`);
});