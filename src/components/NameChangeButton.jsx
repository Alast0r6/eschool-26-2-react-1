function NameChangeButton({ onNameChange }) {
    return (
        <button type="button" className="btn" onClick={onNameChange}>
            Поменять имя
        </button>
    );
}

export default NameChangeButton