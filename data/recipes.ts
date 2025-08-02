// data/recipes.ts

export interface Recipe {
  id: string;
  title: string;
  image: any; // Use 'any' for require() images or specify a more strict type
  description: string;
  ingredients: string[];
  instructions: string[];
  cookingTime: string;
  servings: string;
}

export const recipes: Recipe[] = [
  {
    id: 'alfredo',
    title: 'Creamy Chicken Alfredo Pasta',
    image: require('../assets/alfredo.jpeg'),
    description: 'A rich and creamy pasta dish with tender chicken and a luscious Alfredo sauce. Perfect for a comforting meal.',
    ingredients: [
      '2 cups fettuccine pasta',
      '1 tbsp olive oil',
      '1 lb boneless, skinless chicken breast, cut into cubes',
      '2 cloves garlic, minced',
      '1.5 cups heavy cream',
      '0.5 cup unsalted butter',
      '1.5 cups grated Parmesan cheese',
      'Salt and black pepper to taste',
      'Fresh parsley, chopped (for garnish)'
    ],
    instructions: [
      'Cook fettuccine according to package directions. Drain and set aside.',
      'In a large skillet, heat olive oil over medium heat. Add chicken and cook until browned and cooked through. Remove chicken and set aside.',
      'In the same skillet, melt butter. Add minced garlic and sauté for 1 minute until fragrant.',
      'Pour in heavy cream and bring to a gentle simmer. Reduce heat to low.',
      'Gradually whisk in Parmesan cheese until the sauce is smooth and thickened.',
      'Season with salt and black pepper.',
      'Add cooked chicken and drained fettuccine to the skillet. Toss to coat evenly with the sauce.',
      'Serve immediately, garnished with fresh parsley.'
    ],
    cookingTime: '30 minutes',
    servings: '4'
  },
  {
    id: 'biryani',
    title: 'Spicy Chicken Biryani',
    image: require('../assets/biryani.jpeg'),
    description: 'A fragrant and flavorful rice dish layered with marinated chicken, aromatic spices, and basmati rice. A classic South Asian delicacy.',
    ingredients: [
      '2 cups Basmati rice, soaked for 30 mins',
      '1 lb chicken, cut into pieces',
      '1 cup yogurt',
      '2 large onions, thinly sliced and fried until golden',
      '2 tbsp ginger-garlic paste',
      '1 tbsp red chili powder',
      '1 tsp turmeric powder',
      '1 tsp garam masala',
      '0.5 cup chopped mint leaves',
      '0.5 cup chopped coriander leaves',
      '2 green chilies, slit',
      '2 tbsp lemon juice',
      '2 tbsp oil/ghee',
      'Whole spices (cinnamon stick, cardamom pods, cloves)',
      'Salt to taste',
      'Saffron milk (a few strands of saffron soaked in warm milk)'
    ],
    instructions: [
      'Marinate chicken with yogurt, ginger-garlic paste, red chili powder, turmeric, garam masala, salt, half of the fried onions, mint, coriander, green chilies, and lemon juice for at least 1 hour (or overnight).',
      'In a large pot, heat oil/ghee. Add whole spices and sauté for a minute.',
      'Add marinated chicken and cook on medium heat until chicken is half cooked and gravy thickens.',
      'In a separate pot, boil water with salt for rice. Add soaked and drained Basmati rice and cook until 70% done. Drain.',
      'Layer half of the rice over the chicken gravy in the chicken pot. Sprinkle some fried onions, mint, and coriander.',
      'Add the remaining rice, then the rest of the fried onions, mint, coriander, and drizzle saffron milk.',
      'Cover tightly and cook on low heat (dum) for 15-20 minutes until rice is fully cooked and flavors are combined.',
      'Serve hot with raita.'
    ],
    cookingTime: '1 hour 15 minutes',
    servings: '6'
  },
  {
    id: 'cake',
    title: 'Classic Vanilla Sponge Cake',
    image: require('../assets/cake.jpeg'),
    description: 'A light, fluffy, and moist vanilla cake, perfect for any celebration or just a sweet treat. Easy to make and always a crowd-pleaser.',
    ingredients: [
      '1.5 cups all-purpose flour',
      '1.5 tsp baking powder',
      '0.5 tsp salt',
      '0.5 cup unsalted butter, softened',
      '1 cup granulated sugar',
      '2 large eggs',
      '1 tsp vanilla extract',
      '0.75 cup milk'
    ],
    instructions: [
      'Preheat oven to 350°F (175°C). Grease and flour two 8-inch round cake pans.',
      'In a medium bowl, whisk together flour, baking powder, and salt. Set aside.',
      'In a large bowl, cream together softened butter and sugar until light and fluffy.',
      'Beat in eggs one at a time, then stir in vanilla extract.',
      'Gradually add the dry ingredients to the wet ingredients, alternating with milk, beginning and ending with dry ingredients. Mix until just combined (do not overmix).',
      'Divide batter evenly between the prepared cake pans.',
      'Bake for 25-30 minutes, or until a wooden skewer inserted into the center comes out clean.',
      'Let cakes cool in pans for 10 minutes before inverting onto a wire rack to cool completely.',
      'Once cooled, frost with your favorite frosting.'
    ],
    cookingTime: '45 minutes',
    servings: '8'
  }
];