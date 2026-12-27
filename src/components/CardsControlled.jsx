import { useRef, useState } from 'react';
import { initialCards } from '../data/cards';
import CardList from './CardList';

function CardsControlled() {
    const [query, setQuery] = useState('');
    const inputRef = useRef(null);

    const normalizedQuery = query.trim().toLowerCase();
    const filteredCards = initialCards.filter(
        (card) => 
            card.title.toLowerCase().includes(normalizedQuery) ||
            card.description.toLowerCase().includes(normalizedQuery)
    );

    const handleClear = () => {
        setQuery('');
        inputRef.current?.focus();
    };

    return (
        <section className='section'>
            <h2>Задача 3а. Карточки (контролируемый фильтр)</h2>

            <div className='filter-bar'>
                <input 
                    ref={inputRef} 
                    type="text"
                    className='filter-input'
                    placeholder='Поиск по заголовку или описанию'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)} 
                />
                <button type='button' className='btn' onClick={handleClear}>
                Очистить
                </button>
            </div>

            <CardList cards={filteredCards} />
        </section>
    );
}

export default CardsControlled