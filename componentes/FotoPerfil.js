import React from "react";
import { Image } from "react-native";

export default function FotoPerfil() {
  return (
    <Image
        source={require("../assets/perfil00.jpg")} // ajustar para o arquivo que você tem
        style={{ width: 100, height: 100, borderRadius: 50, marginBottom: 10 }}
    />
  );
}