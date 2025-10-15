import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  selected: "easy" | "medium" | "hard";
  onSelect: (level: "easy" | "medium" | "hard") => void;
};

export default function DifficultySelector({ selected, onSelect }: Props) {
  return (
    <View style={styles.container}>
      {["easy", "medium", "hard"].map((level) => (
        <TouchableOpacity
          key={level}
          style={[styles.button, selected === level && styles.active]}
          onPress={() => onSelect(level as "easy" | "medium" | "hard")}
        >
          <Text style={styles.text}>{level.toUpperCase()}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: "row", justifyContent: "center", marginVertical: 10 },
  button: {
    backgroundColor: "#333",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
    marginHorizontal: 5,
  },
  active: { backgroundColor: "#ff9800" },
  text: { color: "white", fontWeight: "bold" },
});
