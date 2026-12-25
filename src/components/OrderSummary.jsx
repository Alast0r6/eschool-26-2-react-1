function OrderSummary( {booksCount, total} ) {
    return (
        <div className="order-summary">
        <p>Выбрано книг: <strong>{booksCount}</strong></p>
        <p>Итого к оплате: <strong>{total}</strong></p>
        </div>
    )
}

export default OrderSummary