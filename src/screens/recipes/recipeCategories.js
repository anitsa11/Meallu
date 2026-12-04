import {
    LayoutGrid,
    Salad,
    Utensils,
    Soup,
    Sandwich,
    Apple,
    CakeSlice,
    CupSoda,
} from 'lucide-react-native';

export const RECIPE_CATEGORIES = [
    {
        id: 'all',
        title: 'All',
        icon: LayoutGrid,
    },
    {
        id: 'salads',
        title: 'Salads',
        icon: Salad,
    },
    {
        id: 'main',
        title: 'Main dishes',
        icon: Utensils,
    },
    {
        id: 'soups',
        title: 'Soups',
        icon: Soup,
    },
    {
        id: 'wraps',
        title: 'Wraps',
        icon: Sandwich,
    },
    {
        id: 'snacks',
        title: 'Snacks',
        icon: Apple,
    },
    {
        id: 'desserts',
        title: 'Desserts',
        icon: CakeSlice,
    },
    {
        id: 'drinks',
        title: 'Drinks',
        icon: CupSoda,
    },
];