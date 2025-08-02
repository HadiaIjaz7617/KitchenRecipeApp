// import React from 'react';
// import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
// import { MaterialIcons } from '@expo/vector-icons'; // ✅ Correct import for Expo
// import { useRouter } from 'expo-router';

// const bottomNavigation = () => {
//   const router = useRouter();

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={() => router.push('/categories')} style={styles.item}>
//         <MaterialIcons name="category" size={26} color="#FFA07A" />
//         <Text style={styles.label}>Categories</Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         onPress={() => router.push('/addyourownrecipe')}
//         style={styles.fabButton}
//       >
//         <MaterialIcons name="add" size={30} color="#fff" />
//       </TouchableOpacity>

//       <TouchableOpacity onPress={() => router.push('/profile')} style={styles.item}>
//         <MaterialIcons name="person" size={26} color="#FFA07A" />
//         <Text style={styles.label}>Profile</Text>
//       </TouchableOpacity>
//     </View>
//   );
// };

// export default bottomNavigation;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     backgroundColor: '#FFF7F2',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 40,
//     paddingTop: 10,
//     paddingBottom: 20,
//     position: 'absolute',
//     bottom: 0,
//     width: '100%',
//     elevation: 5,
//     borderTopWidth: 1,
//     borderTopColor: '#ddd',
//   },
//   item: {
//     alignItems: 'center',
//   },
//   label: {
//     fontSize: 12,
//     color: '#FFA07A',
//     marginTop: 2,
//   },
//   fabButton: {
//     position: 'absolute',
//     bottom: 25,
//     alignSelf: 'center',
//     backgroundColor: '#FFA07A',
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     justifyContent: 'center',
//     alignItems: 'center',
//     elevation: 6,
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.2,
//     shadowRadius: 4,
//   },
// });
