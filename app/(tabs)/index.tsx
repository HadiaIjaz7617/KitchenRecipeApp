import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
  Platform,
  TextInput,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter, useLocalSearchParams } from 'expo-router';

const { width } = Dimensions.get('window');
const { recipeId } = useLocalSearchParams();

// ✅ Step 1: Strictly Typed Path for Categories
type Category = {
  id: string;
  name: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  path: '/breakfast' | '/lunch' | '/dinner' | '/snacks' | '/dessert';
};

export default function HomeScreen() {
  const router = useRouter();

  // ✅ Step 2: Properly Typed Array
  const categories: Category[] = [
    { id: '1', name: 'Breakfast', icon: 'egg-fried', path: '/breakfast' },
    { id: '2', name: 'Lunch', icon: 'food-fork-drink', path: '/lunch' },
    { id: '3', name: 'Dinner', icon: 'bowl-mix', path: '/dinner' },
    { id: '4', name: 'Snacks', icon: 'cookie-outline', path: '/snacks' },
    { id: '5', name: 'Desserts', icon: 'ice-cream', path: '/dessert' },
  ];

  const trendingRecipes = [
  {
    id: 'omelette',
    title: 'Omelette',
    image: require('../../assets/omelette.jpeg'),
    time: '10 min',
    path: '/breakfast', // 👈 linked to category
  },
  {
    id: 'biryani',
    title: 'Chicken Biryani',
    image: require('../../assets/biryani.jpeg'),
    time: '45 min',
    path: '/lunch',
  },
  {
    id: 'cake',
    title: 'Vanilla Cake',
    image: require('../../assets/cake.jpeg'),
    time: '50 min',
    path: '/dessert',
  },
];


const popularItems = [
  {
    id: 'paratha',
    title: 'Paratha',
    image: require('../../assets/paratha.jpeg'),
    rating: 4.8,
    path: '/breakfast',
  },
  {
    id: 'pizza',
    title: 'CheeseBalls Pizza',
    image: require('../../assets/cheeseballs.jpeg'),
    rating: 4.5,
    path: '/dinner',
  },
  {
    id: 'fries',
    title: 'French Fries',
    image: require('../../assets/fries.jpeg'),
    rating: 4.2,
    path: '/snacks',
  },
];


  // ✅ Step 3: Reusable navigation handler
  const handleCategoryPress = (category: Category) => {
    router.push(category.path);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerText}>
            <Text style={{ color: '#FF6B6B' }}>ZH</Text>
            <Text style={{ color: '#333' }}>Tasty</Text>
          </Text>
          <View style={styles.headerIcons}>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="bookmark-outline" size={24} color="#FF6B6B" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="add-circle-outline" size={24} color="#FF6B6B" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Ionicons name="reload-outline" size={24} color="#FF6B6B" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#666" style={{ marginRight: 8 }} />
          <TextInput
            placeholder="Search recipes..."
            placeholderTextColor="#aaa"
            style={styles.searchInput}
          />
        </View>

        {/* ✅ Categories Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Categories</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}
          >
            {categories.map(category => (
              <TouchableOpacity
                key={category.id}
                style={styles.categoryCard}
                onPress={() => handleCategoryPress(category)}
              >
                <MaterialCommunityIcons name={category.icon} size={40} color="#34C759" />
                <Text style={styles.categoryName}>{category.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Trending Recipes Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Trending Recipes</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recipesContainer}>
            {trendingRecipes.map(recipe => (
              <TouchableOpacity
                key={recipe.id}
                style={styles.recipeCard}
                onPress={() => router.push(`/recipeDetail?recipeId=${recipe.id}`)}
              >
                <Image source={recipe.image} style={styles.recipeImage} />
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeTitle}>{recipe.title}</Text>
                  <Text style={styles.recipeTime}>{recipe.time}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Items Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Items</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.recipesContainer}>
            {popularItems.map(item => (
              <TouchableOpacity key={item.id} style={styles.recipeCard}>
                <Image source={item.image} style={styles.recipeImage} />
                <View style={styles.recipeInfo}>
                  <Text style={styles.recipeTitle}>{item.title}</Text>
                  <View style={styles.ratingContainer}>
                    <Ionicons name="star" size={16} color="#FFD700" />
                    <Text style={styles.ratingText}>{item.rating}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Add Recipe Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contribute</Text>
          <TouchableOpacity style={styles.addRecipeCard} onPress={() => router.push('/login')}>
            <Ionicons name="add-circle-outline" size={50} color="#34C759" />
            <Text style={styles.addRecipeText}>Add Your Own Recipe</Text>
            <Text style={styles.addRecipeSubtitle}>Login/Signup required</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF5F0',
    paddingTop: Platform.OS === 'android' ? 30 : 0,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#FFF0EB',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  headerText: {
    fontSize: 28,
    fontWeight: 'bold',
    fontStyle: 'italic',
  },
  headerIcons: {
    flexDirection: 'row',
  },
  iconButton: {
    marginLeft: 15,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0EB',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#FF6B6B',
  },
  section: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 15,
  },
  categoriesContainer: {
    paddingRight: 10,
  },
  categoryCard: {
    backgroundColor: '#FFE8E8' ,// soft red-pink for cards
    color: '#FF6B6B',      // icon color
    borderRadius: 15,
    padding: 15,
    alignItems: 'center',
    marginRight: 15,
    width: width / 3.5,
    aspectRatio: 1,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryName: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '500',
    color: '#555',
    textAlign: 'center',
  },
  recipesContainer: {
    paddingRight: 10,
  },
  recipeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    width: width * 0.45,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3,
    overflow: 'hidden',
  },
  recipeImage: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  recipeInfo: {
    padding: 10,
  },
  recipeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginBottom: 5,
  },
  recipeTime: {
    fontSize: 13,
    color: '#666',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },
  ratingText: {
    marginLeft: 5,
    fontSize: 13,
    color: '#666',
    fontWeight: 'bold',
  },
  addRecipeCard: {
    backgroundColor: '#FFF0EB',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#FF6B6B'

  },
  addRecipeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FF6B6B',
    marginTop: 10,
    textAlign: 'center',
  },
  addRecipeSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
    textAlign: 'center',
  },
});
