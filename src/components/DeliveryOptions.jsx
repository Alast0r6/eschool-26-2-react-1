export const PICKUP_POINTS = [
  'ул. Ленина, д. 10',
  'пр. Мира, д. 45',
  'ул. Пушкина, д. 3',
];

function DeliveryOption( {delivery, onChange} ) {
    return (
        <div className="order-block">
            <h3>Способ получения</h3>

            <div className="radio-group">
                <label>
                    <input 
                        type="radio" 
                        name="delivery-method"
                        checked={delivery.method === 'pickup'}
                        onChange={() => onChange({method: 'pickup'})}
                    />
                    Самовывоз
                </label>
                <label>
                    <input 
                        type="radio" 
                        name="delivery-method"
                        checked={delivery.method === 'courier'}
                        onChange={() => onChange({method: 'courier'})}
                    />
                    Курьер
                </label>
            </div>

            {delivery.method === 'pickup' ? (
                <label className="field">
                    Пункт выдачи:
                    <select
                        value={delivery.point}
                        onChange={(e) => onChange({ point: e.target.value })}
                    >
                        {PICKUP_POINTS.map((point) => (
                            <option key={point} value={point}>
                                {point}
                            </option>
                        ))}
                    </select>
                </label>
            ): (
                <div className="courier-fields">
                    <label className="field">
                        Адрес доставки:
                        <input 
                            type="text"
                            placeholder="Город, улица, дом, квартира"
                            value={delivery.address}
                            onChange={(e) => onChange({ address: e.target.value })} 
                        />
                    </label>

                    <label className="checkbox-field">
                        <input 
                            type="checkbox"
                            checked={delivery.giftWrap}
                            onChange={(e) => onChange({ giftWrap: e.target.checked })} 
                        />
                        Подарочная упаковка (+100 ₽)
                    </label>
                </div>
            )}
        </div>
    );
}

export default DeliveryOption