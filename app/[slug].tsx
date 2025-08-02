// app/recipes/[slug].tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

// ✅ Map image keys to local asset imports (complete list)
const imageMap: Record<string, any> = {
  // Breakfast
  'omelette': require('@/assets/omelette.jpeg'),
  'pancakes': require('@/assets/pancakes.jpeg'),
  'paratha': require('@/assets/paratha.jpeg'),
  'smoothie': require('@/assets/smoothie.jpeg'),
  'french-toast': require('@/assets/french-toast.jpeg'),

  // Lunch
  'karahi': require('@/assets/karahi.png'),
  'pulao': require('@/assets/pulao.png'),
  'shami-wrap': require('@/assets/shami-wrap.png'),
  'chaat': require('@/assets/chaat.png'),
  'fried-rice': require('@/assets/fried-rice.png'),

  // Dinner
  'grilled-chicken': require('@/assets/grilled-chicken.png'),
  'biryani': require('@/assets/biryani.png'),
  'paneer': require('@/assets/paneer.png'),
  'spaghetti': require('@/assets/spaghetti.png'),
  'fish-curry': require('@/assets/fish-curry.png'),

  // Snacks
  'fries': require('@/assets/fries.png'),
  'samosa': require('@/assets/samosa.png'),
  'pakora': require('@/assets/pakora.png'),
  'bread-pizza': require('@/assets/bread-pizza.png'),
  'nuggets': require('@/assets/nuggets.png'),

  // Desserts
  'cake': require('@/assets/cake.png'),
  'brownie': require('@/assets/brownie.png'),
  'icecream': require('@/assets/icecream.png'),
  'gulab-jamun': require('@/assets/gulab-jamun.png'),
  'kheer': require('@/assets/kheer.png'),
};

export default function RecipeDetailScreen() {
  const { title, image, ingredients, instructions, calories, time } = useLocalSearchParams();

  const [activeTab, setActiveTab] = useState<'ingredients' | 'instructions' | 'calories'>('ingredients');
  const parsedIngredients = typeof ingredients === 'string' ? JSON.parse(ingredients) : [];
  const localImage = imageMap[image as string];

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Text style={styles.backText}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{title}</Text>

      {localImage && (
        <Image source={localImage} style={styles.dishImage} />
      )}

      <View style={styles.tabButtons}>
        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'ingredients' && styles.activeTab]}
          onPress={() => setActiveTab('ingredients')}
        >
          <Text style={styles.tabText}>🧂 Ingredients</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'instructions' && styles.activeTab]}
          onPress={() => setActiveTab('instructions')}
        >
          <Text style={styles.tabText}>📖 Steps</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tabButton, activeTab === 'calories' && styles.activeTab]}
          onPress={() => setActiveTab('calories')}
        >
          <Text style={styles.tabText}>🔥 Calories</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'ingredients' && (
        <View style={styles.ingredientsList}>
          {parsedIngredients.map((item: string, index: number) => (
            <View key={index} style={styles.ingredientItem}>
              <Text style={styles.ingredientEmoji}>✅</Text>
              <Text style={styles.ingredientText}>{item}</Text>
            </View>
          ))}
        </View>
      )}

      {activeTab === 'instructions' && (
        <Text style={styles.instructions}>{instructions}</Text>
      )}

      {activeTab === 'calories' && (
        <Text style={styles.caloriesText}>{calories}</Text>
      )}
      <TouchableOpacity style={styles.downloadBtn} onPress={() => console.log('Download Pressed')}>
  <Text style={styles.downloadIcon}>⬇️</Text>
  <Text style={styles.downloadText}>Download Recipe</Text>
</TouchableOpacity>


      <View style={styles.timeBox}>
        <Text style={styles.timeText}>⏰ Estimated Time: {time || '20 minutes'}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7f2',
    padding: 16,
  },
  backBtn: {
    marginBottom: 10,
  },
  backText: {
    fontSize: 16,
    color: '#FF6347',
    fontWeight: '600',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FF6347',
    textAlign: 'center',
    marginBottom: 10,
  },
  dishImage: {
    width: '100%',
    height: 220,
    borderRadius: 12,
    marginBottom: 16,
  },
  tabButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 16,
  },
  tabButton: {
    backgroundColor: '#ffece6',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  activeTab: {
    backgroundColor: '#FF6347',
  },
  tabText: {
    color: '#333',
    fontWeight: '600',
  },
  ingredientsList: {
    marginBottom: 20,
  },
  ingredientItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  ingredientEmoji: {
    fontSize: 16,
    marginRight: 8,
  },
  ingredientText: {
    fontSize: 16,
    color: '#444',
  },
  instructions: {
    fontSize: 16,
    color: '#555',
    lineHeight: 22,
  },
  caloriesText: {
    fontSize: 16,
    color: '#444',
    marginBottom: 20,
  },
  timeBox: {
    backgroundColor: '#fff0ec',
    borderRadius: 10,
    padding: 14,
    marginTop: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ffd4c4',
  },
  timeText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FF6347',
  },
  downloadBtn: {
  flexDirection: 'row',
  alignItems: 'center',
  alignSelf: 'center',
  backgroundColor: '#ffd8cc',
  paddingVertical: 10,
  paddingHorizontal: 20,
  borderRadius: 12,
  marginBottom: 10,
},
downloadIcon: {
  fontSize: 18,
  marginRight: 8,
},
downloadText: {
  fontSize: 16,
  fontWeight: '600',
  color: '#FF6347',
},

});
