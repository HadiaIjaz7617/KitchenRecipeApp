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

const dinnerRecipes = [
  {
    title: 'Grilled Chicken',
    image: require('@/assets/grilled-chicken.png'),
    imageKey: 'grilled-chicken',
    ingredients: [
      '2 Chicken breasts',
      '1 tbsp Olive oil',
      'Salt to taste',
      '1 tsp Black pepper',
      '2 Garlic cloves (minced)',
    ],
    instructions:
      '1. Marinate chicken with olive oil, garlic, salt, and pepper.\n' +
      '2. Preheat grill to medium heat.\n' +
      '3. Place chicken on grill, cook for 6–7 mins per side.\n' +
      '4. Make sure internal temperature reaches 165°F.\n' +
      '5. Let rest for 5 mins before slicing. Serve with salad or rice.',
    calories: 'Calories: 280 kcal | Protein: 35g | Fat: 10g | Carbs: 0g | Fiber: 0g',
    time: '30 minutes',
  },
  {
    title: 'Beef Biryani',
    image: require('@/assets/biryani.png'),
    imageKey: 'biryani',
    ingredients: [
      '500g Beef',
      '2 cups Basmati rice',
      '1 cup Yogurt',
      '2 Onions (sliced)',
      '2 tbsp Biryani Masala',
      'Oil, Salt, Whole spices',
    ],
    instructions:
      '1. Marinate beef with yogurt and biryani spices for 30 mins.\n' +
      '2. Cook beef until tender in pressure cooker.\n' +
      '3. Separately boil rice until 80% cooked.\n' +
      '4. Layer rice and beef with fried onions.\n' +
      '5. Steam ("dum") for 15–20 mins.\n' +
      '6. Serve with raita and salad.',
    calories: 'Calories: 600 kcal | Protein: 28g | Fat: 25g | Carbs: 65g | Sodium: 700mg',
    time: '1 hour',
  },
  {
    title: 'Paneer Butter Masala',
    image: require('@/assets/paneer.png'),
    imageKey: 'paneer',
    ingredients: [
      '200g Paneer (cubed)',
      '3 Tomatoes (pureed)',
      '2 tbsp Butter',
      '2 tbsp Cream',
      '1 tsp Garam Masala',
      '1 tsp Ginger-Garlic Paste',
    ],
    instructions:
      '1. Heat butter in pan and sauté ginger-garlic paste.\n' +
      '2. Add tomato puree, cook until oil separates.\n' +
      '3. Add cream, salt, garam masala.\n' +
      '4. Add paneer and simmer for 10–15 mins.\n' +
      '5. Garnish with coriander. Serve with naan or rice.',
    calories: 'Calories: 450 kcal | Protein: 17g | Fat: 35g | Carbs: 12g | Calcium: 200mg',
    time: '40 minutes',
  },
  {
    title: 'Spaghetti',
    image: require('@/assets/spaghetti.png'),
    imageKey: 'spaghetti',
    ingredients: [
      '200g Spaghetti',
      '1 cup Tomato sauce',
      '2 Garlic cloves (chopped)',
      'Basil leaves (fresh)',
      'Grated Parmesan cheese',
    ],
    instructions:
      '1. Boil spaghetti in salted water until al dente.\n' +
      '2. In pan, sauté garlic in olive oil.\n' +
      '3. Add tomato sauce and basil, cook 5 mins.\n' +
      '4. Mix spaghetti and toss well.\n' +
      '5. Garnish with parmesan and serve hot.',
    calories: 'Calories: 390 kcal | Protein: 12g | Fat: 9g | Carbs: 65g | Fiber: 3g',
    time: '25 minutes',
  },
  {
    title: 'Fish Curry',
    image: require('@/assets/fish-curry.png'),
    imageKey: 'fish-curry',
    ingredients: [
      '300g Fish fillets',
      '1 cup Coconut milk',
      '1 Onion (chopped)',
      '1 tsp Mustard seeds',
      'Curry leaves',
      'Spices (turmeric, chili, salt)',
    ],
    instructions:
      '1. Heat oil, add mustard seeds and curry leaves.\n' +
      '2. Sauté onion and spices till golden.\n' +
      '3. Pour in coconut milk, bring to simmer.\n' +
      '4. Add fish pieces and cook 10–12 mins.\n' +
      '5. Serve hot with boiled rice.',
    calories: 'Calories: 320 kcal | Protein: 25g | Fat: 20g | Carbs: 10g | Omega-3: High',
    time: '35 minutes',
  },
];

export default function DinnerScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍽️ Dinner Recipes</Text>

      {dinnerRecipes.map((item, index) => (
        <View key={index} style={styles.card}>
          <Image source={item.image} style={styles.image} />
          <Text style={styles.title}>{item.title}</Text>

          <TouchableOpacity
            style={styles.viewButton}
            onPress={() =>
              router.push({
                pathname: '/[slug]', // ✅ ensures routing to app/[slug].tsx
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
