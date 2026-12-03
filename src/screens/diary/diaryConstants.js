import { Sunrise, Sun, Moon, Apple } from 'lucide-react-native';

export const DEFAULT_DAILY_GOAL = 2000;

export const MEAL_TYPES = [
    {
        id: 'breakfast',
        title: 'Breakfast',
        percentage: 0.25,
        icon: Sunrise,
    },
    {
        id: 'lunch',
        title: 'Lunch',
        percentage: 0.35,
        icon: Sun,
    },
    {
        id: 'dinner',
        title: 'Dinner',
        percentage: 0.30,
        icon: Moon,
    },
    {
        id: 'snacks',
        title: 'Snacks',
        percentage: 0.10,
        icon: Apple,
    },
];