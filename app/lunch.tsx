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

const lunchRecipes = [
  {
    title: 'Chicken Karahi',
    image: require('@/assets/karahi.png'),
    imageKey: 'karahi',
    ingredients: [
      'Chicken – 500g',
      'Tomatoes – 3 chopped',
      'Ginger garlic paste – 1 tbsp',
      'Oil – 3 tbsp',
      'Spices (salt, red chili, garam masala)',
    ],
    instructions:
      '1. Heat oil in a deep pan.\n' +
      '2. Add ginger garlic paste and sauté for a minute.\n' +
      '3. Add chicken pieces and cook until color changes.\n' +
      '4. Add tomatoes and cook until they break down.\n' +
      '5. Add all spices, mix well and cook on medium flame.\n' +
      '6. Stir occasionally until oil separates.\n' +
      '7. Garnish with coriander and serve hot with naan or rice.',
    calories: 'Calories: 450 kcal | Protein: 35g | Fat: 28g | Carbs: 8g | Iron: 18%',
    time: '35 minutes',
  },
  {
    title: 'Veggie Pulao',
    image: require('@/assets/pulao.png'),
    imageKey: 'pulao',
    ingredients: [
      'Rice – 1 cup',
      'Mixed veggies – 1 cup',
      'Whole spices – 1 tsp',
      'Salt – to taste',
      'Onion – 1 sliced',
    ],
    instructions:
      '1. Wash and soak rice for 15 minutes.\n' +
      '2. In a pot, heat oil and add whole spices and sliced onions.\n' +
      '3. Add mixed vegetables and sauté briefly.\n' +
      '4. Add soaked rice and 1.5 cups water.\n' +
      '5. Add salt and mix.\n' +
      '6. Cook covered on medium heat until water dries.\n' +
      '7. Steam on low heat for 5 minutes and serve.',
    calories: 'Calories: 380 kcal | Protein: 6g | Fat: 10g | Carbs: 65g | Fiber: 4g',
    time: '30 minutes',
  },
  {
    title: 'Shami Kebab Wrap',
    image: require('@/assets/shami-wrap.png'),
    imageKey: 'shami-wrap',
    ingredients: [
      'Shami kebab – 2',
      'Paratha or wrap',
      'Onions & chutney',
      'Tomato slices',
    ],
    instructions:
      '1. Heat or fry the Shami kebabs.\n' +
      '2. Place on a warm paratha or tortilla.\n' +
      '3. Add sliced onions, chutney, and tomato slices.\n' +
      '4. Roll tightly and toast on a pan with little oil.\n' +
      '5. Serve hot with raita or ketchup.',
    calories: 'Calories: 320 kcal | Protein: 18g | Fat: 14g | Carbs: 28g | Sodium: 320mg',
    time: '15 minutes',
  },
  {
    title: 'Chana Chaat',
    image: require('@/assets/chaat.png'),
    imageKey: 'chaat',
    ingredients: [
      'Boiled chickpeas – 1 cup',
      'Tomatoes – 1 chopped',
      'Onion – 1 chopped',
      'Lemon juice – 1 tbsp',
      'Spices & chutney',
    ],
    instructions:
      '1. In a bowl, combine chickpeas, onions, and tomatoes.\n' +
      '2. Add salt, red chili powder, and chaat masala.\n' +
      '3. Pour in lemon juice and green chutney.\n' +
      '4. Mix well and chill for 10 minutes.\n' +
      '5. Serve with papri or yogurt topping.',
    calories: 'Calories: 290 kcal | Protein: 12g | Fat: 6g | Carbs: 40g | Fiber: 8g',
    time: '10 minutes',
  },
  {
    title: 'Fried Rice',
    image: require('@/assets/fried-rice.png'),
    imageKey: 'fried-rice',
    ingredients: [
      'Cooked rice – 1.5 cups',
      'Vegetables – 1 cup',
      'Soy sauce – 2 tbsp',
      'Oil – 1 tbsp',
      'Salt & pepper',
    ],
    instructions:
      '1. Heat oil in a wok or pan.\n' +
      '2. Add chopped vegetables and stir-fry for 2–3 minutes.\n' +
      '3. Add cooked rice and mix well.\n' +
      '4. Add soy sauce, salt, and pepper.\n' +
      '5. Stir on high heat for 5 minutes.\n' +
      '6. Serve hot with raita or chili sauce.',
    calories: 'Calories: 400 kcal | Protein: 7g | Fat: 9g | Carbs: 68g | Sodium: 420mg',
    time: '20 minutes',
  },
];

export default function LunchScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍛 Lunch Recipes</Text>

      {lunchRecipes.map((item, index) => (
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
