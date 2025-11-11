import React from "react";
import { ScrollView } from "react-native";
import Titulo from "./componentes/Titulo";
import Saudacao from "./componentes/Saudacao";
import FotoPerfil from "./componentes/FotoPerfil";
import CartaoUsuario from "./componentes/CartaoUsuario";


export default function App() {
  return (
    <ScrollView>
      <Titulo />
      <Saudacao nome="Pedro" />
      <FotoPerfil />

      <CartaoUsuario
        nome="gabriel"
        descricao="Programador Mobile"
        img={require("./assets/perfil00.png")}
      />

      <CartaoUsuario
        nome="Pedro"
        descricao="Programador Mobile"
        img={require("./assets/perfil01.png")}
      />

      <CartaoUsuario
        nome="Guilherme"
        descricao="Programador Mobile"
        img={require("./assets/perfil02.png")}
      />
       <CartaoUsuario
        nome="nicolas"
        descricao="Programador Mobile"
        img={require("./assets/perfil03.png")}
      />

      <CartaoUsuario
        nome="thiago"
        descricao="Programador Mobile"
        img={require("./assets/perfil04.png")}
      />

    </ScrollView>
 );
}