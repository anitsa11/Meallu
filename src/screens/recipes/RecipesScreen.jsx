import { useState } from 'react';
import { ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { useTheme } from '../../theme/ThemeContext';
import { createRecipesScreenStyles } from '../../components/recipes/recipesScreenStyles';

import RecipesHeader from './views/RecipesHeader';
import RecipeSearch from './views/RecipeSearch';
import RecipeCategories from './views/RecipeCategories';

export default function RecipesScreen() {
    const { colors } = useTheme();
    const styles = createRecipesScreenStyles(colors);

    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    function handleFavorites() {
        Alert.alert('Favorite recipes', 'Coming soon');
    }

    return (
        <SafeAreaView
            style={styles.container}
            edges={['top', 'left', 'right']}
        >
            <ScrollView
                contentContainerStyle={styles.content}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                <RecipesHeader
                    colors={colors}
                    styles={styles}
                    onFavorites={handleFavorites}
                />

                <RecipeSearch
                    value={search}
                    onChangeText={setSearch}
                    colors={colors}
                    styles={styles}
                />

                <RecipeCategories
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                    colors={colors}
                    styles={styles}
                />
            </ScrollView>
        </SafeAreaView>
    );
}