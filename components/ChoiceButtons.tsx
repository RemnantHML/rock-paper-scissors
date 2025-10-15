import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  onSelect: (choice: string) => void;
};

export default function ChoiceButtons({ onSelect }: Props) {
  const choices = ["rock", "paper", "scissors"];

  return (
    <View style={styles.container}>
      {choices.map((choice) => (
        <TouchableOpacity
          key={choice}
          style={styles.choiceButton}
          onPress={() => onSelect(choice)}
        >
          <Text style={styles.choiceText}>{choice.toUpperCase()}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "center", marginVertical: 20 },
  choiceButton: {
    backgroundColor: "#444",
    padding: 15,
    marginHorizontal: 8,
    borderRadius: 10,
  },
  choiceText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
