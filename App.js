import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function App() {
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [resultado, setResultado] = useState(null);

  function buscar() {
    fetch(`https://api.github.com/users/${nomeUsuario}`)
      .then(res => res.json())
      .then(dados => setResultado(dados));
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 20 }}>
      <Text style={{ fontSize: 20, marginBottom: 10 }}>Buscador API</Text>
      
      <TextInput
        placeholder="Digite o usuário do GitHub"
        value={nomeUsuario}
        onChangeText={setNomeUsuario}
        style={{ borderWidth: 1, padding: 8, marginBottom: 10 }}
      />
      
      <Button title="Buscar" onPress={buscar} />

      {resultado && (
        <View style={{ marginTop: 20 }}>
          <Text>Nome: {resultado.name}</Text>
          <Text>Bio: {resultado.bio}</Text>
          <Text>Seguidores: {resultado.followers}</Text>
        </View>
      )}
    </View>
  );
}