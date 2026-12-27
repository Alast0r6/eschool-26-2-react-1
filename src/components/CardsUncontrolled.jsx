import { useRef, useState } from 'react';
import { initialCards } from '../data/cards';
import CardList from './CardList';

function CardsUncontrolled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);
    
    const normalizedQuery = query.trim().toLowerCase();
    const filteredCards = initialCards.filter(
        (card) =>
            card.title.toLowerCase().includes(normalizedQuery) ||
            card.description.toLowerCase().includes(normalizedQuery)
    );

    const handleInputChange = () => {
        setQuery(inputRef.current?.value || '');
    };

    const handleClear = () => {
        setQuery('');
        if (inputRef.current) {
            inputRef.current.value = '';
            inputRef.current.focus();
        }
    };

    return (
        <section className='section'>
            <h2>Задача 3б. Карточки (неконтролируемый фильтр)</h2>

            <div className='filter-bar'>
                <input
                    ref={inputRef} 
                    type="text" 
                    className='filter-input'
                    placeholder='Поиск по заголовку или описанию'
                    onChange={handleInputChange}
                />
                <button type='button' className='btn' onClick={handleClear}>
                    Очистить
                </button>
            </div>

            <CardList cards={filteredCards} />
        </section>
    );

}

export default CardsUncontrolled