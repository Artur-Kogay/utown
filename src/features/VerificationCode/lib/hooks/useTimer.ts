import { useEffect, useState } from "react"

export const useTimer = () => {
    const DURATION_TIME: number = 3 * 60 * 1000;
    const [endTime, setEndTime] = useState<null | number>(null)
    const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false)
    const [timeNow, setTimeNow] = useState<number>(Date.now())

    useEffect(() => {
        if (!isTimerRunning || !endTime) return

        setTimeNow(Date.now());

        const interval = setInterval(() => {
            const different = endTime - Date.now();

            if (different <= 0) {
                clearInterval(interval)
                setIsTimerRunning(false);
                setTimeNow(endTime)
            } else {
                setTimeNow(Date.now())
            }


        }, 1000)
        return () => clearInterval(interval)

    }, [isTimerRunning, endTime])


    const startTimer = () => {
        if (isTimerRunning) return;

        setEndTime(Date.now() + DURATION_TIME);
        setTimeNow(Date.now());
        setIsTimerRunning(true)
    }


    const resetTimer = () => {
        setIsTimerRunning(false)
        setTimeNow(Date.now())
        setEndTime(null)
    }

    const remainingMS = endTime ? Math.max(endTime - timeNow, 0) : DURATION_TIME;
    const seconds = Math.floor(remainingMS / 1000) % 60;
    const minutes = Math.floor(remainingMS / 1000 / 60);

    return {
        isTimerRunning,
        seconds,
        minutes,
        startTimer,
        resetTimer
    }
}