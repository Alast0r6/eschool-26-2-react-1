function GiftSection({ isGift, giftNote, onChange }) {
    return (
        <div className="order-block">
            <h3>Подарок</h3>

            <label className="checkbox-field">
                <input 
                    type="checkbox"
                    checked={isGift}
                    onChange={(e) => onChange({ isGift: e.target.checked })} 
                />
                Это подарок
            </label>

            {isGift && (
                <label className="field">
                    Подпись на открытке:
                    <input 
                        type="text"
                        placeholder="С днём рождения!"
                        value={giftNote}
                        onChange={(e) => onChange({ giftNote: e.target.value })} 
                    />
                </label>
            )}
        </div>
    );
}

export default GiftSection