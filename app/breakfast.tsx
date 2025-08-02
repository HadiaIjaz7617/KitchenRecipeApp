import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { router } from 'expo-router';

const breakfastRecipes = [
  {
    title: 'Omelette',
    image: require('@/assets/omelette.jpeg'),
    imageKey: 'omelette',
    ingredients: [
      '2 Eggs',
      '1 tbsp Milk',
      'Salt to taste',
      '1 tbsp chopped onions',
      '1 tbsp chopped tomatoes',
    ],
    instructions:
      '1. Crack the eggs into a bowl and beat with milk and salt.\n' +
      '2. Add chopped onions and tomatoes.\n' +
      '3. Heat a non-stick pan on medium flame.\n' +
      '4. Pour the egg mixture and spread evenly.\n' +
      '5. Let it cook until the base is firm.\n' +
      '6. Carefully flip and cook the other side.\n' +
      '7. Serve warm with toast or chutney.',
    calories: 'Calories: 210 kcal | Protein: 12g | Fat: 15g | Carbs: 2g | Iron: 6%',
    time: '10 minutes',
  },
  {
    title: 'Pancakes',
    image: require('@/assets/pancakes.jpeg'),
    imageKey: 'pancakes',
    ingredients: [
      '1 cup Flour',
      '1 cup Milk',
      '1 Egg',
      '1 tsp Baking powder',
      '2 tbsp Sugar',
      '1 tbsp Butter',
    ],
    instructions:
      '1. In a bowl, combine flour, sugar, and baking powder.\n' +
      '2. Add milk and egg. Mix until batter is smooth.\n' +
      '3. Heat butter in a non-stick pan.\n' +
      '4. Pour 1/4 cup of batter and cook till bubbles form.\n' +
      '5. Flip and cook other side until golden.\n' +
      '6. Serve with honey, syrup, or fresh fruits.',
    calories: 'Calories: 320 kcal | Protein: 6g | Fat: 10g | Carbs: 40g | Calcium: 15%',
    time: '20 minutes',
  },
  {
    title: 'Paratha',
    image: require('@/assets/paratha.jpeg'),
    imageKey: 'paratha',
    ingredients: [
      '1 cup Wheat flour',
      'Pinch of Salt',
      'Water to knead',
      '2 tsp Ghee or Oil',
    ],
    instructions:
      '1. Mix wheat flour and salt in a bowl.\n' +
      '2. Add water gradually and knead a soft dough.\n' +
      '3. Let it rest for 15 minutes.\n' +
      '4. Divide and roll into flat round shapes.\n' +
      '5. Heat tawa and cook with ghee on both sides till golden.\n' +
      '6. Serve hot with achar or yogurt.',
    calories: 'Calories: 280 kcal | Protein: 5g | Fat: 12g | Carbs: 28g | Fiber: 3g',
    time: '15 minutes',
  },
  {
    title: 'Smoothie Bowl',
    image: require('@/assets/smoothie.jpeg'),
    imageKey: 'smoothie',
    ingredients: [
      '1 Banana',
      '1/2 cup Berries',
      '1/2 cup Yogurt',
      '1 tsp Honey',
      '2 tbsp Granola',
    ],
    instructions:
      '1. In a blender, add banana, berries, yogurt, and honey.\n' +
      '2. Blend until creamy.\n' +
      '3. Pour into a bowl and top with granola and more fruits.\n' +
      '4. Chill for 5 mins before serving.\n' +
      '5. A refreshing and nutritious start to your day!',
    calories: 'Calories: 250 kcal | Protein: 4g | Fat: 5g | Carbs: 35g | Vitamin C: 25%',
    time: '10 minutes',
  },
  {
    title: 'French Toast',
    image: require('@/assets/french-toast.jpeg'),
    imageKey: 'french-toast',
    ingredients: [
      '2 Bread slices',
      '1 Egg',
      '1/4 cup Milk',
      '1 tbsp Sugar',
      'Pinch of Cinnamon',
    ],
    instructions:
      '1. Beat egg, milk, sugar, and cinnamon together.\n' +
      '2. Dip bread slices in the mixture thoroughly.\n' +
      '3. Heat a pan and cook soaked slices until both sides are golden.\n' +
      '4. Serve hot with maple syrup, banana slices, or jam.',
    calories: 'Calories: 270 kcal | Protein: 6g | Fat: 7g | Carbs: 22g | Potassium: 140mg',
    time: '15 minutes',
  },
];

export default function BreakfastScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍳 Breakfast Recipes</Text>

      {breakfastRecipes.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>

          <TouchableOpacity
            style={styles.viewButton}
            onPress={() =>
              router.push({
                pathname: '/[slug]',
                params: {
                  slug: item.imageKey,
                  title: item.title,
                  image: item.imageKey,
                  ingredients: JSON.stringify(item.ingredients),
                  instructions: item.instructions,
                  calories: item.calories,
                  time: item.time,
                },
              })
            }
          >
            <Text style={styles.viewButtonText}>View Recipe</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7f2',
    padding: 16,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FF6347',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
    resizeMode: 'cover',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  viewButton: {
    backgroundColor: '#FF6347',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  viewButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
