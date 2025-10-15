import { StyleSheet, Text, View } from "react-native";

type Props = {
  userChoice: string;
  aiChoice: string;
  result: string;
};

export default function ResultDisplay({ userChoice, aiChoice, result }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>You chose: {userChoice}</Text>
      <Text style={styles.text}>AI chose: {aiChoice}</Text>
      <Text
        style={[
          styles.result,
          result === "win" ? styles.win : result === "lose" ? styles.lose : styles.draw,
        ]}
      >
        {result.toUpperCase()}!
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", marginTop: 20 },
  text: { color: "white", fontSize: 18, marginVertical: 3 },
  result: { fontSize: 28, fontWeight: "bold", marginTop: 10 },
  win: { color: "#4caf50" },
  lose: { color: "#f44336" },
  draw: { color: "#ffc107" },
});
