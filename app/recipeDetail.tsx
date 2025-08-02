import { View, Text, Image, ScrollView, StyleSheet } from 'react-native';
import { Recipe, recipes } from '../data/recipes';
import { useNavigation, useLocalSearchParams, useRouter } from 'expo-router';
import { useState, useEffect } from 'react';

export default function RecipeDetailScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const { recipeId } = useLocalSearchParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    if (recipeId) {
      const foundRecipe = recipes.find(r => r.id === recipeId);
      if (foundRecipe) {
        setRecipe(foundRecipe);
      } else {
        console.warn('Recipe not found for ID:', recipeId);
        router.back();
      }
    }
  }, [recipeId]);

  if (!recipe) return <Text>Loading...</Text>;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={recipe.image} style={styles.image} />
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.description}>{recipe.description}</Text>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((item, index) => (
        <Text key={index} style={styles.item}>• {item}</Text>
      ))}

      <Text style={styles.sectionTitle}>Instructions</Text>
      {recipe.instructions.map((step, index) => (
        <Text key={index} style={styles.item}>{index + 1}. {step}</Text>
      ))}

      <Text style={styles.meta}>Cooking Time: {recipe.cookingTime}</Text>
      <Text style={styles.meta}>Servings: {recipe.servings}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingBottom: 50,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 15,
    marginBottom: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    fontSize: 16,
    marginBottom: 15,
    color: '#555',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
  },
  item: {
    fontSize: 16,
    marginBottom: 3,
  },
  meta: {
    marginTop: 10,
    fontSize: 14,
    fontStyle: 'italic',
    color: '#777',
  },
});
