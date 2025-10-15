import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import ChoiceButtons from "../../components/ChoiceButtons";
import DifficultySelector from "../../components/DifficultySelector";
import ResultDisplay from "../../components/ResultDisplay";
import { commonStyles } from "../../styles/commonStyles";
import { determineWinner, getAIChoice } from "../../utils/gameLogic";

export default function GameScreen() {
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("medium");
  const [userChoice, setUserChoice] = useState<string | null>(null);
  const [aiChoice, setAIChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);

  const handlePlay = (choice: string) => {
    const aiMove = getAIChoice(difficulty, choice);
    const outcome = determineWinner(choice, aiMove);
    setUserChoice(choice);
    setAIChoice(aiMove);
    setResult(outcome);
  };

  return (
    <View style={[commonStyles.container, styles.container]}>
      <Text style={styles.title}>🪨 Rock Paper Scissors ✂️</Text>

      <DifficultySelector
        selected={difficulty}
        onSelect={(level) => setDifficulty(level)}
      />

      <ChoiceButtons onSelect={handlePlay} />

      {result && (
        <ResultDisplay userChoice={userChoice!} aiChoice={aiChoice!} result={result} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: "#111" },
  title: {
    fontSize: 26,
    color: "white",
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
});
