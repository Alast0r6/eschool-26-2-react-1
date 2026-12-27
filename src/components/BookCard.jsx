function BookCard( {book, onChange} ) {
    const handleDecrease = () => {
        onChange({qty: Math.max(0, book.qty - 1)});
    };
    
    const handleIncrease = () => {
        onChange({qty: book.qty + 1});
    };
    
    const handleTypeChange = (newType) => {
        if (newType === 'paper') {
            onChange({type: 'paper', cover:book.cover || 'soft'});
        } else {
            onChange({type: 'ebook'});
        }
    };

    return (
        <div className="book-card">
            <div className="book-info">
                <h4>{book.title}</h4>
                <p className="book-author">{book.author}</p>
                <p className="book-price">{book.price}</p>
            </div>

            <div className="book-qty">
                <button 
                    type="button" 
                    className="btn" 
                    onClick={handleDecrease} 
                    disabled={book.qty === 0}
                >
                    -
                </button>
                <span>{book.qty}</span>
                <button 
                    type="button" 
                    className="btn" 
                    onClick={handleIncrease}
                >
                    +
                </button>
            </div>

            <div className="book-options">
                <label>
                    <input 
                        type="radio"
                        name={`type-${book.id}`}
                        checked={book.type === 'paper'}
                        onChange={() => handleTypeChange('paper')} 
                    />
                    Бумажная
                </label>
                <label>
                    <input 
                        type="radio"
                        name={`type-${book.id}`}
                        checked={book.type === 'ebook'}
                        onChange={() => handleTypeChange('ebook')} 
                    />
                    Электронная
                </label>
            </div>

            {book.type === 'paper' && (
                <div className="book-options">
                    <label>
                        <input 
                            type="radio"
                            name={`cover-${book.id}`}
                            checked={book.cover === 'soft'}
                            onChange={() => onChange({cover: 'soft'})} 
                        />
                        Мягкая (+0 ₽)
                    </label>
                    <label>
                        <input 
                            type="radio"
                            name={`cover-${book.id}`}
                            checked={book.cover === 'hard'}
                            onChange={() => onChange({cover: 'hard'})} 
                        />
                        Твёрдая (+200 ₽)
                    </label>
                </div>
            )}
        </div>
    );
}

export default BookCard