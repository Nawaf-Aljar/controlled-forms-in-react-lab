import { useState } from 'react';

function Bookshelf(){

    const [books, setBooks] = useState({   
            title: '', 
            author: '' 
        })
    const [allBooks, setAllBooks] = useState([]) 

    function handleSubmit(event){
        event.preventDefault()

        const newBook = {
            title: books.title,
            author: books.author,
        }
        console.log(newBook)
        setAllBooks([...allBooks, newBook])
        setBooks({
            title: " ",
            author: " "
        })
    }
    function handleInputChange(event){
        setBooks({...books, [event.target.name]: event.target.value})
    }

    return(
    <>
        <div className="bookshelfDiv">
         <div className="formDiv">
          <h3>Add a Book</h3>
          <form onSubmit={handleSubmit}>
            <label htmlFor="title">Title: </label>
            <input name='title' id='title' onChange={handleInputChange} type="text" value={books.title}/>
            <label htmlFor="author">Author: </label>
            <input name='author' id='author' onChange={handleInputChange} type="text" value={books.author}/>
            <button>Add Book</button>
          </form>
        </div>
         <div className="bookCardsDiv">{allBooks.map((oneBook) => 
            <p>Title: {oneBook.title}, Author: {oneBook.author}</p>
         )}</div>
        </div>
    </>
    )
}

export default Bookshelf