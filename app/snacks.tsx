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

const snackRecipes = [
  {
    title: 'French Fries',
    image: require('@/assets/fries.png'),
    imageKey: 'fries',
    ingredients: ['3 medium Potatoes', 'Salt – to taste', 'Oil – for deep frying'],
    instructions:
      '1. Peel and cut potatoes into sticks.\n' +
      '2. Soak in cold water for 15 minutes and pat dry.\n' +
      '3. Heat oil and deep fry until golden and crispy.\n' +
      '4. Remove on tissue paper. Sprinkle salt.\n' +
      '5. Serve with ketchup or garlic mayo.',
    calories: 'Calories: 320 kcal | Protein: 3g | Fat: 18g | Carbs: 35g | Fiber: 4g',
    time: '15 minutes',
  },
  {
    title: 'Samosa',
    image: require('@/assets/samosa.png'),
    imageKey: 'samosa',
    ingredients: ['6 Samosa Patti', '1 cup Spiced potato filling', 'Oil – for frying'],
    instructions:
      '1. Prepare or buy samosa patti.\n' +
      '2. Fill with potato masala or meat.\n' +
      '3. Fold into triangle shape and seal edges.\n' +
      '4. Deep fry until golden brown.\n' +
      '5. Serve with chutney.',
    calories: 'Calories: 280 kcal | Protein: 4g | Fat: 14g | Carbs: 30g | Sodium: 180mg',
    time: '25 minutes',
  },
  {
    title: 'Pakora',
    image: require('@/assets/pakora.png'),
    imageKey: 'pakora',
    ingredients: ['1 cup Gram flour', '1 cup Mixed veggies', 'Salt', 'Spices', 'Water'],
    instructions:
      '1. In a bowl, mix besan with salt and spices.\n' +
      '2. Add chopped onions, spinach, or potatoes.\n' +
      '3. Add water slowly to make a thick batter.\n' +
      '4. Deep fry spoonfuls until golden brown.\n' +
      '5. Serve with chutney or ketchup.',
    calories: 'Calories: 300 kcal | Protein: 6g | Fat: 15g | Carbs: 28g | Fiber: 3g',
    time: '20 minutes',
  },
  {
    title: 'Bread Pizza',
    image: require('@/assets/bread-pizza.png'),
    imageKey: 'bread-pizza',
    ingredients: ['4 Bread slices', 'Pizza sauce', 'Grated cheese', 'Chopped vegetables'],
    instructions:
      '1. Spread pizza sauce over bread slices.\n' +
      '2. Add chopped onions, capsicum, olives.\n' +
      '3. Top with shredded cheese.\n' +
      '4. Bake in oven or toast on pan until cheese melts.\n' +
      '5. Slice and serve hot.',
    calories: 'Calories: 350 kcal | Protein: 10g | Fat: 12g | Carbs: 42g | Calcium: 150mg',
    time: '10 minutes',
  },
  {
    title: 'Chicken Nuggets',
    image: require('@/assets/nuggets.png'),
    imageKey: 'nuggets',
    ingredients: ['250g Chicken (minced)', 'Bread crumbs', '1 Egg', 'Salt & Spices'],
    instructions:
      '1. Mix minced chicken with spices and shape into nuggets.\n' +
      '2. Dip in beaten egg and coat with breadcrumbs.\n' +
      '3. Deep fry until golden and cooked through.\n' +
      '4. Drain excess oil and serve with dip.',
    calories: 'Calories: 360 kcal | Protein: 18g | Fat: 20g | Carbs: 25g | Sodium: 400mg',
    time: '15 minutes',
  },
];

export default function SnacksScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍟 Snack Recipes</Text>

      {snackRecipes.map((item, index) => (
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
