import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function CartaoUsuario({ nome, descricao, img }) {
  const source =
    typeof img === "number" ? img : img && img.uri ? img : img ? { uri: String(img) } : null;

  return (
    <View style={styles.card}>
      {source && <Image source={source} style={styles.avatar} />}
      <View style={styles.info}>
        <Text style={styles.nome}>{nome}</Text>
        <Text style={styles.desc}>{descricao}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", padding: 10, alignItems: "center" },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 12 },
  info: {},
  nome: { fontWeight: "700" },
  desc: { color: "#666" },
});