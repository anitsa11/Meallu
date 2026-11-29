import { useCalendarContext } from '../context/CalendarContext';

function addDays(date, amount) {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + amount);

    return newDate;
}

function isSameDay(firstDate, secondDate) {
    return firstDate.toDateString() === secondDate.toDateString();
}

function getWeekDays(centerDate) {
    return Array.from({ length: 7 }, (_, index) =>
        addDays(centerDate, index - 3)
    );
}

export function useCalendar() {
    const {
        selectedDate,
        setSelectedDate,
    } = useCalendarContext();

    const today = new Date();
    const days = getWeekDays(selectedDate);
    const isToday = isSameDay(selectedDate, today);

    function selectDate(date) {
        setSelectedDate(new Date(date));
    }

    function changeDay(direction) {
        setSelectedDate(previousDate =>
            addDays(previousDate, direction)
        );
    }

    function goToToday() {
        setSelectedDate(new Date());
    }

    return {
        today,
        selectedDate,
        days,
        isToday,
        selectDate,
        changeDay,
        goToToday,
    };
}