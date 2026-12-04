import { useState } from 'react';

import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
} from 'react-native';

import { RECIPE_CATEGORIES } from '../recipeCategories';

export default function RecipeCategories({
    selectedCategory,
    onSelectCategory,
    colors,
    styles,
}) {
    const [scrollPosition, setScrollPosition] = useState(0);
    const [contentWidth, setContentWidth] = useState(0);
    const [visibleWidth, setVisibleWidth] = useState(0);

    const trackWidth = 100;

    const canScroll = contentWidth > visibleWidth;

    const indicatorWidth = contentWidth > 0
        ? Math.min(
            trackWidth,
            trackWidth * visibleWidth / contentWidth
        )
        : trackWidth;

    const maxScroll = Math.max(
        contentWidth - visibleWidth,
        1
    );

    const scrollProgress = Math.min(
        Math.max(scrollPosition / maxScroll, 0),
        1
    );

    const indicatorPosition =
        scrollProgress * (trackWidth - indicatorWidth);

    return (
        <View style={styles.categoriesSection}>

            <Text style={styles.sectionTitle}>
                Categories
            </Text>

            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesList}
                scrollEventThrottle={16}
                onLayout={(event) => {
                    setVisibleWidth(
                        event.nativeEvent.layout.width
                    );
                }}
                onContentSizeChange={(width) => {
                    setContentWidth(width);
                }}
                onScroll={(event) => {
                    setScrollPosition(
                        event.nativeEvent.contentOffset.x
                    );
                }}
            >
                {RECIPE_CATEGORIES.map((category) => {
                    const Icon = category.icon;

                    const isSelected =
                        selectedCategory === category.id;

                    return (
                        <TouchableOpacity
                            key={category.id}
                            style={styles.categoryItem}
                            onPress={() => onSelectCategory(category.id)}
                            activeOpacity={0.7}
                        >
                            <View
                                style={[
                                    styles.categoryIcon,
                                    isSelected &&
                                        styles.activeCategoryIcon,
                                ]}
                            >
                                <Icon
                                    size={24}
                                    strokeWidth={1.8}
                                    color={
                                        isSelected
                                            ? colors.buttonText
                                            : colors.primary
                                    }
                                />
                            </View>

                            <Text
                                style={[
                                    styles.categoryText,
                                    isSelected &&
                                        styles.activeCategoryText,
                                ]}
                            >
                                {category.title}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>

            {canScroll && visibleWidth > 0 && (
                <View style={styles.scrollIndicatorContainer}>
                    <View style={styles.scrollIndicatorTrack}>
                        <View
                            style={[
                                styles.scrollIndicator,
                                {
                                    width: indicatorWidth,
                                    transform: [
                                        {
                                            translateX: indicatorPosition,
                                        },
                                    ],
                                },
                            ]}
                        />
                    </View>
                </View>
            )}

        </View>
    );
}