import { useEffect, useState } from 'react';
import QuoteCard from './QuoteCard';
import CategorySelect from './CategorySelect';

function Quotes() {
    const [quote, setQuote] = useState(null);
    const [category, setCategory] = useState('');
    const [status, setStatus] = useState('loading');
    const [error, setError] = useState('');
    const [requestId, setRequestId] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchQuote() {
            setStatus('loading');
            setError('');

            let url = '/api/quoteoftheday';
            if (category) {
                url = `/api/randomquotes?categories=${encodeURIComponent(category)}`;
            } else if (requestId > 0) {
                url = '/api/randomquotes';
            }

            try {
                const response = await fetch(url, { signal: controller.signal });

                if (!response.ok) {
                    throw new Error(`Ошибка сервера: ${response.status}`);
                }

                const data = await response.json();

                if(!Array.isArray(data) || data.length === 0) {
                    throw new Error('Цитата не найдена');
                }

                setQuote(data[0]);
                setStatus('success');
            } catch (err) {
                if (err.name === 'AbortError') return;

                setError(err.message || 'Не удалось загрузить цитату');
                setStatus('error');
            }
        }
        fetchQuote();
        return () => controller.abort();
        }, [category, requestId]);

        const handleCategoryChange = (newCategory) => {
            setCategory(newCategory);
            setRequestId((id) => id + 1);
        };

        const handleRandomClick = () => {
            setCategory('');
            setRequestId((id) => id + 1);
        };

        const handleRetry = () => {
            setRequestId((id) => id + 1);
        };

        return (
            <section className="section">
                <h2>Задача 5. Цитаты</h2>

                <div className="quotes-controls">
                    <CategorySelect value={category} onChange={handleCategoryChange} />
                    <button type="button" className="btn btn-primary" onClick={handleRandomClick}>
                        Получить случайную цитату
                    </button>
                </div>

                {status === 'loading' && <p className="quotes-status">Загрузка...</p>}

                {status === 'error' && (
                <div className="quotes-error">
                    <p>Ошибка: {error}</p>
                    <button type="button" className="btn" onClick={handleRetry}>
                       Повторить
                    </button>
                </div>
                )}
                {status === 'success' && <QuoteCard quote={quote} />}
            </section>
    );
}

export default Quotes