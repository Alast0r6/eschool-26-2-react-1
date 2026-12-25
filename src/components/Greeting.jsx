function Greeting({ name, isChanged }) {
    return (
        <p className="greeting">
            {isChanged ? `Привет, у тебя поменялось имя, теперь ты ${name}!` : `Привет, ${name}!`}
        </p>
    );
}

export default Greeting