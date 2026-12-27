function QuoteCard({ quote }) {
    if (!quote) return null;

    return (
        <blockquote className="quote-card">
            <p className="quote-text">"{quote.quote}"</p>
            <footer className="quote-author">- {quote.author || 'Неизвестный автор'}</footer>
        </blockquote>
    );
}

export default QuoteCard