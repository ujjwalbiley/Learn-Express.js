const express = require("express");
const { books } = require("../data/books.json");
const { users } = require("../data/users.json");

const router = express.Router();

/**
 * Routes : /books
 * Method : GET
 * Description : Get All The List Of Books In The System
 * Access : Public
 * Parameters : None
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: books,
  });
});

/**
 * Routes : /books/:id
 * Method : GET
 * Description : Get A Book By ID   
 * Access : Public  
 *  Parameters : id
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const book = books.find((each) => each.id === id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found For Id:${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: book,
  });
});

/**
 * Routes : /books
 * Method : POST
 * Description : Create/Register A New Book
 * Access : Public
 * Parameters : none
 */
router.post("/", (req, res) => {
  //req.nody Should Have The Following Fields
  const { id, name, author, genre, price, publisher} = req.body;

  // Check if all required fields are provided
  if (!id || !name || !author || !genre || !price || !publisher) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  //Check If The Book With Same ID Already Exists
  const book = books.find((each) => each.id === id)
  if (book) {
    return res.status(400).json({
      success: false,
      message: `Book Already Exists With Id:${id}`,
    });
  }

  //Add The New Book To The Books Array
  books.push({ id, name, author, genre, price, publisher });

  res.status(201).json({
    success: true,
    message: "Book Created Successfully",
    data: {id, name, author, genre, price, publisher}
  });
});

/**
 * Routes : /books/:id
 * Method : PUT
 * Description : Update A Book By ID
 * Access : Public
 * Parameters : id
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { data} = req.body;

  if(!data || Object.keys(data).length === 0) {
  //  if(!data) {
    return res.status(400).json({
      success: false,
      message: "Please Provide Data For Update",
    });
  }

  //Check If The Book Exists
  const book = books.find((each) => each.id === id)
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found For Id:${id}`,
    });
  }

  //Update The Book Details
// Object.assign(book, data);
//Alternatively, You Can Update Each Field Individually
const updatedBook = books.map((each) => {
  if (each.id === id) {
    return { ...each, ...data };
  }
  return each;
}); 


  // book.name = name;
  // book.author = author;
  // book.genre = genre;
  // book.price = price;
  // book.publisher = publisher;

  res.status(200).json({
    success: true,
    message: "Book Updated Successfully",
    data: updatedBook
  });
});

/**
 * Routes : /books/:id
 * Method : DELETE
 * Description : Delete A Book By ID
 * Access : Public
 * Parameters : id
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const book = books.find((each) => each.id === id);
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book Not Found For Id:${id}`,
    });
  }

  //Delete The Book From The Books Array
  const updatedbooks = books.filter((each) => each.id !== id)

  res.status(200).json({
    success: true,
    message: "Book Deleted Successfully",
    data: updatedbooks
  });
});

/**
 * Routes : /books/issued/for-users
 * Method : GET
 * Description : Get All Issued Books
 * Access : Public
 * Parameters : none
 */
router.get('/issued/for-users', (req,res)=> {
  // const issuedBooks = books.filter((each) => each.issued === true);

  const userWithIssuedBooks = users.filter((each) => {
    if(each.issuedBook) {
      return each;
    }
  });

  const issuedBooks = [];
  
 userWithIssuedBooks.forEach((each) => {
    const book = books.find((book) => book.id === each.issuedBook);

    book.issuedBy = each.name;
    book.issuedDate = each.issuedDate;
    book.returnDate = each.returnDate;
    issuedBooks.push(book);
  })

  if(!issuedBooks === 0) {
    return res.status(404).json({
      success: false,
      message: "No Books Are Issued Yet"
    })
  }

  res.status(200).json({
    success: true,
    data: issuedBooks
  });
});

module.exports = router;