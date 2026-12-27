import Card from './Card'

function CardList({ cards }) {
    if (cards.length === 0) {
        return <p className='empty-message'>Ничего не найдено</p>;
    }

    return (
        <div className='cards-grid'>
            {cards.map((card) => (
            <Card
                key={card.id}
                title={card.title}
                description={card.description}
                bgColor={card.bgColor}
            />
            ))}
        </div>
    );
}

export default CardList