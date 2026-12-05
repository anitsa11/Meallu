import { createNativeStackNavigator } from '@react-navigation/native-stack';

import RecipesScreen from '../screens/recipes/RecipesScreen';
import RecipeDetailsScreen from '../screens/recipes/detailsView/RecipeDetailsScreen';
import FavoriteRecipesScreen from '../screens/recipes/favoritesView/FavoriteRecipesScreen';

const Stack = createNativeStackNavigator();

export default function RecipesNavigator() {
    return (
        <Stack.Navigator
            initialRouteName="RecipesMain"
            screenOptions={{
                headerShown: false,
                animation: 'slide_from_right',
            }}
        >

            <Stack.Screen
                name="RecipesMain"
                component={RecipesScreen}
            />

            <Stack.Screen
                name="RecipeDetails"
                component={RecipeDetailsScreen}
            />

            <Stack.Screen
                name="FavoriteRecipes"
                component={FavoriteRecipesScreen}
            />

        </Stack.Navigator>
    );
}