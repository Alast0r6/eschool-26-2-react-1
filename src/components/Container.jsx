import { use, useState } from 'react';
import Greeting from './Greeting';
import NameChangeButton from './NameChangeButton';
import Card from './Card';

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

            <div className='cards-grid'>
                <Card 
                    title="React"
                    description="Библиотека для создания пользовательских интерфейсов" 
                    bgColor="#e3f2fd"
                >
                    <span>Компонентный подход</span>
                </Card>

                <Card 
                    title="Props"
                    description="Передают данные сверху вниз от родителя к ребёнку." 
                    bgColor="#f3e5f5"
                >
                    <ul>
                        <li>Только для чтения</li>
                        <li>Любые типы данных</li>
                    </ul>
                </Card>

                <Card
                    title="State"
                    description="Локальное состояние компонента, меняющееся со временем"
                    bgColor="#e8f5e9" 
                />

                <Card
                    title="Children"
                    description="Позволяет передавать любую разметку внутрь тега компонента."
                    bgColor="#fff3e0"
                >
                    <strong>Поддерживает JSX</strong>
                </Card>

                <Card
                    title="Vite"
                    description="Быстрый сборщик и dev-сервер для фронтенда."
                    bgColor="#fce4ec"
                />

                <Card
                    title="CSS"
                    description="Отвечает за внешний вид и сетку компонентов."
                    bgColor="#e0f7fa"
                >
                    <small>Стили лежат в App.css</small>
                </Card>
            </div>
        </section>
    );
}

export default Container