import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateRecipe() {
  const [recipeName, setRecipeName] = useState("");
  const [servingSize, setServingSize] = useState(4);
  const [ingredients, setIngredients] = useState([
    { amount: 1, unit: "cup", name: "" },
  ]);
  const [steps, setSteps] = useState([""]);

  const addIngredient = () => {
    setIngredients([...ingredients, { amount: 1, unit: "", name: "" }]);
  };

  const updateIngredient = (
    index: number,
    field: "amount" | "unit" | "name",
    value: string
  ) => {
    const newIngredients = [...ingredients];

    if (field === "amount") {
      const parsed = parseFloat(value);
      newIngredients[index].amount = isNaN(parsed) ? 0 : parsed;
    } else if (field === "unit") {
      newIngredients[index].unit = value;
    } else if (field === "name") {
      newIngredients[index].name = value;
    }

    setIngredients(newIngredients);
  };

  const updateStep = (index: number, value: string) => {
    const newSteps = [...steps];
    newSteps[index] = value;
    setSteps(newSteps);
  };

  const addStep = () => {
    setSteps([...steps, ""]);
  };

  const handleSave = () => {
    console.log("Recipe Name:", recipeName);
    console.log("Serving Size:", servingSize);
    console.log("Ingredients:", ingredients);
    console.log("Steps:", steps);
    // Save or navigate
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Create Your Own Recipe</Text>

      <TextInput
        placeholder="Recipe Name"
        style={styles.input}
        value={recipeName}
        onChangeText={setRecipeName}
      />

      <View style={styles.servingContainer}>
        <Text style={styles.label}>Serving Size: {servingSize}</Text>
        <View style={styles.servingButtons}>
          <TouchableOpacity
            onPress={() => setServingSize(Math.max(1, servingSize - 1))}
          >
            <Text style={styles.button}>-</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => setServingSize(servingSize + 1)}>
            <Text style={styles.button}>+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.subheading}>Ingredients:</Text>
      {ingredients.map((ingredient, index) => (
        <View key={index} style={styles.ingredientRow}>
          <TextInput
            style={styles.ingredientInput}
            placeholder="Amount"
            keyboardType="numeric"
            value={(ingredient.amount * servingSize).toString()}
            onChangeText={(text) =>
              updateIngredient(
                index,
                "amount",
                (parseFloat(text) / servingSize).toString()
              )
            }
          />
          <TextInput
            style={styles.ingredientInput}
            placeholder="Unit"
            value={ingredient.unit}
            onChangeText={(text) => updateIngredient(index, "unit", text)}
          />
          <TextInput
            style={styles.ingredientInput}
            placeholder="Name"
            value={ingredient.name}
            onChangeText={(text) => updateIngredient(index, "name", text)}
          />
        </View>
      ))}
      <TouchableOpacity onPress={addIngredient} style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Ingredient</Text>
      </TouchableOpacity>

      <Text style={styles.subheading}>Steps:</Text>
      {steps.map((step, index) => (
        <TextInput
          key={index}
          placeholder={`Step ${index + 1}`}
          style={styles.input}
          multiline
          value={step}
          onChangeText={(text) => updateStep(index, text)}
        />
      ))}
      <TouchableOpacity onPress={addStep} style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Step</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Recipe</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#fff7f2",
    flexGrow: 1,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#FF6347",
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 12,
    borderRadius: 10,
    borderColor: "#ccc",
    borderWidth: 1,
  },
  servingContainer: {
    marginBottom: 20,
  },
  servingButtons: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 12,
    marginTop: 10,
  },
  button: {
    fontSize: 24,
    paddingHorizontal: 16,
    paddingVertical: 4,
    backgroundColor: "#FF6347",
    color: "#fff",
    borderRadius: 6,
  },
  label: {
    fontSize: 16,
    textAlign: "center",
  },
  subheading: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
    color: "#333",
  },
  ingredientRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 10,
  },
  ingredientInput: {
    flex: 1,
    borderColor: "#ccc",
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#fff",
  },
  addButton: {
    backgroundColor: "#ffa07a",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 15,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  saveButton: {
    backgroundColor: "#FF6347",
    padding: 15,
    borderRadius: 10,
    marginTop: 10,
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
