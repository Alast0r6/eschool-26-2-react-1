import { use, useEffect, useState } from 'react';
import TimerDisplay from './TimerDisplay';
import TimerControls from './TimerControls';

const STEP = 5;

function Timer() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        if (!isRunning) return;

        const id = setInterval(() => {
            setSeconds((s) => s + 1);
        }, 1000);

        return () => clearInterval(id);
    }, [isRunning]);

    const handleToggle = () => {
        setIsRunning((prev) => !prev);
    };

    const handleBack = () => {
        setSeconds((s) => Math.max(0, s - STEP));
    };

    const handleForward = () => {
        setSeconds((s) => s + STEP);
    }

    const handleReset = () => {
        setIsRunning(false);
        setSeconds(0);
    };

    return (
        <section className='section'>
            <h2>Задача 4. Таймер</h2>

            <div className='timer'>
                <TimerDisplay seconds={seconds} />
                <TimerControls
                    isRunning={isRunning}
                    onToggle={handleToggle}
                    onBack={handleBack}
                    onForward={handleForward}
                    onReset={handleReset} 
                />
            </div>
        </section>
    );
}

export default Timer