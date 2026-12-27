import { use, useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';

const NAMES = ['Алексей', 'Мария', 'Дмитрий', 'Елена', 'Иван', 'Ольга'];
const getRandomNames = () => {
    const index = Math.floor(Math.random() * NAMES.length);
    return NAMES[index];
};

function Container() {
    const [name, setName] = useState(getRandomNames);
    const [isChanged, setIsChanged] = useState(false);

    const handleNameChange = () => {
        const otherNames = NAMES.filter((item) => item !== name);
        const nextName = otherNames[Math.floor(Math.random() * otherNames.length)]
        setName(nextName);
        setIsChanged(true);
    };

    return (
        <section className='section'>
            <h2>Задача 1. Приветствие</h2>

            <div className='greeting-bar'>
                <Greeting name={name} isChanged={isChanged} />
                <NameChangeButton onNameChange={handleNameChange} />
            </div>

        </section>
    );
}

export default Container