const bookStore= {
  Users: [
    {
      id: 1,
      fullName: "Dell",
      userName: 15,
      password: "1234",
    },

    {
      id: 2,
      fullName: "Varney",
      userName: 16,
      password: "abcd",
    },

    {
      id: 3,
      fullName: "Varro",
      userName: 16,
      password: "abcd",
    },

  ],
  Books: [
    {
      id: 1,
      bookName: "The Great Gatsby",
      publisher: "Scribner",
      book_cover_photo: "https://example.com/great-gatsby.jpg",
      publisher_date: "1925-04-10",
      author: "F. Scott Fitzgerald",
      quantity: 3,
      Genre: "Fiction",
    },


  {
    id: 2,
    bookName: "To Kill a Mockingbird",
    publisher: "J.B. Lippincott",
    book_cover_photo: "https://example.com/mockingbird.jpg",
    publisher_date: "1960-07-11",
    author: "Harper Lee",
    quantity: 5,
    Genre: "Fiction",
  },

  {
    id: 3,
    bookName: "To Kill a Mockingbird",
    publisher: "J.B. Lippincott",
    book_cover_photo: "https://example.com/mockingbird.jpg",
    publisher_date: "1960-07-11",
    author: "Harper Lee",
    quantity: 5,
    Genre: "Fiction",
  }
],

  Sale: [  
    {
      id: 1,
      bookId: 1,
      userId: 1,
      quantity: 1,
      totalSales: 1,
      paymentStates: "completed",
      paymentMethod: "Credit Card",
      saleDate: "2023-10-01",
    },

    {
        id: 2,
      bookId: 2,
      userId: 2,
      quantity: 7,
      totalSales: 10,
      paymentStates: "not completed",
      paymentMethod: "Credit Card",
      saleDate: "2023-10-01",
    }

    
  ],
};
    

 



export default bookStore;


