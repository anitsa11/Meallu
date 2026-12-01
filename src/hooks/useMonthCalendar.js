import { useCalendarContext } from '../context/CalendarContext';

export function useMonthCalendar() {
    const { selectedDate, setSelectedDate } = useCalendarContext();

    const today = new Date();

    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();

    const firstDay = new Date(year, month, 1);

    const startOffset = (firstDay.getDay() + 6) % 7;

    const days = Array.from({ length: 42 }, (_, index) => {
        return new Date(year, month, index - startOffset + 1);
    });

    const weeks = Array.from({ length: 6 }, (_, index) => {
        return days.slice(index * 7, index * 7 + 7);
    });

    function selectDate(date) {
        setSelectedDate(new Date(date));
    }

    function changeMonth(direction) {
        setSelectedDate(previousDate => {
            const nextMonth = new Date(
                previousDate.getFullYear(),
                previousDate.getMonth() + direction,
                1
            );

            const lastDay = new Date(
                nextMonth.getFullYear(),
                nextMonth.getMonth() + 1,
                0
            ).getDate();

            nextMonth.setDate(
                Math.min(previousDate.getDate(), lastDay)
            );

            return nextMonth;
        });
    }

    function goToToday() {
        setSelectedDate(new Date());
    }

    function isCurrentMonth(date) {
        return date.getMonth() === month &&
            date.getFullYear() === year;
    }

    function isSelected(date) {
        return date.toDateString() === selectedDate.toDateString();
    }

    function isToday(date) {
        return date.toDateString() === today.toDateString();
    }

    return {
        today,
        selectedDate,
        year,
        month,
        weeks,
        selectDate,
        changeMonth,
        goToToday,
        isCurrentMonth,
        isSelected,
        isToday,
    };
}