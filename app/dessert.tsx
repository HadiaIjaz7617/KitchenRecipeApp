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

const dessertRecipes = [
  {
    title: 'Chocolate Cake',
    image: require('@/assets/cake.png'),
    imageKey: 'cake',
    ingredients: [
      '1.5 cups Flour',
      '0.5 cup Cocoa powder',
      '2 Eggs',
      '1 cup Sugar',
      '100g Butter',
      '1 tsp Baking powder',
    ],
    instructions:
      '1. Preheat oven to 180°C.\n' +
      '2. Mix flour, cocoa, baking powder in a bowl.\n' +
      '3. Beat eggs with sugar and melted butter.\n' +
      '4. Combine wet and dry ingredients.\n' +
      '5. Pour into a greased pan and bake 30–35 mins.\n' +
      '6. Cool before slicing.',
    calories: 'Calories: 450 kcal | Protein: 6g | Fat: 22g | Carbs: 60g | Sugar: 30g',
    time: '45 minutes',
  },
  {
    title: 'Brownie',
    image: require('@/assets/brownie.png'),
    imageKey: 'brownie',
    ingredients: [
      '200g Dark chocolate',
      '100g Butter',
      '1 cup Sugar',
      '3 Eggs',
      '1 cup Flour',
    ],
    instructions:
      '1. Melt chocolate and butter together.\n' +
      '2. Stir in sugar, then eggs one by one.\n' +
      '3. Add flour and mix to a thick batter.\n' +
      '4. Pour into tray and bake at 175°C for 25 mins.\n' +
      '5. Cool and cut into squares.',
    calories: 'Calories: 400 kcal | Protein: 5g | Fat: 25g | Carbs: 45g | Sugar: 28g',
    time: '35 minutes',
  },
  {
    title: 'Ice Cream',
    image: require('@/assets/icecream.png'),
    imageKey: 'icecream',
    ingredients: [
      '2 cups Milk',
      '1 cup Cream',
      '0.5 cup Sugar',
      '1 tsp Vanilla extract',
    ],
    instructions:
      '1. Mix milk, cream, sugar, and vanilla.\n' +
      '2. Chill the mixture in fridge.\n' +
      '3. Transfer to freezer-safe bowl.\n' +
      '4. Stir every hour for 4–6 hours for smooth texture.\n' +
      '5. Scoop and serve.',
    calories: 'Calories: 300 kcal | Protein: 4g | Fat: 18g | Carbs: 28g | Sugar: 25g',
    time: '6 hours (freeze)',
  },
  {
    title: 'Gulab Jamun',
    image: require('@/assets/gulab-jamun.png'),
    imageKey: 'gulab-jamun',
    ingredients: [
      '1 cup Khoya',
      '2 tbsp Flour',
      'Cardamom – 2',
      'Sugar syrup (warm)',
      'Ghee – for frying',
    ],
    instructions:
      '1. Mix khoya and flour into dough.\n' +
      '2. Make smooth balls.\n' +
      '3. Fry on medium flame until golden.\n' +
      '4. Soak in warm sugar syrup for 1 hour.\n' +
      '5. Serve warm or chilled.',
    calories: 'Calories: 420 kcal | Protein: 7g | Fat: 20g | Carbs: 55g | Sugar: 35g',
    time: '40 minutes',
  },
  {
    title: 'Kheer',
    image: require('@/assets/kheer.png'),
    imageKey: 'kheer',
    ingredients: [
      '1 liter Milk',
      '0.5 cup Rice',
      '0.5 cup Sugar',
      '2 Cardamoms',
      'Almonds & Pistachios (garnish)',
    ],
    instructions:
      '1. Wash and soak rice for 30 mins.\n' +
      '2. Boil milk and add rice.\n' +
      '3. Stir continuously to avoid burning.\n' +
      '4. Add cardamom and sugar after thickening.\n' +
      '5. Garnish with nuts and serve cold.',
    calories: 'Calories: 350 kcal | Protein: 8g | Fat: 10g | Carbs: 55g | Calcium: 250mg',
    time: '45 minutes',
  },
];

export default function DessertScreen() {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🍰 Dessert Recipes</Text>

      {dessertRecipes.map((item, index) => (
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
