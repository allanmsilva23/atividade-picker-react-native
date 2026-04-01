import { useState } from 'react';
import { View, Text, StyleSheet, Image, Button, Alert, ScrollView } from 'react-native';
// Importando o Picker corretamente após a instalação
import { Picker } from '@react-native-picker/picker';

export default function App() {
  // useState: controla os valores dinâmicos escolhidos pelo usuário
  const [produto, setProduto] = useState('');
  const [bebida, setBebida] = useState('');

  // Tabela de preços para calcular o total
  const precos = {
    'Hambúrguer': 25.00,
    'Pizza': 40.00,
    'Hot Dog': 15.00,
    'Refrigerante': 8.00,
    'Suco': 10.00,
    'Água': 5.00,
  };

  const imagens = {
    'Hambúrguer': 'https://cdn-icons-png.flaticon.com/512/3075/3075977.png',
    'Pizza': 'https://cdn-icons-png.flaticon.com/512/3132/3132693.png',
    'Hot Dog': 'https://cdn-icons-png.flaticon.com/512/2102/2102354.png',
    'Refrigerante': 'https://cdn-icons-png.flaticon.com/512/5308/5308645.png',
    'Suco': 'https://cdn-icons-png.flaticon.com/512/1687/1687077.png',
    'Água': 'https://cdn-icons-png.flaticon.com/512/2447/2447774.png',
  };

  const calcularTotal = () => {
    let total = 0;
    if (produto) total += precos[produto];
    if (bebida) total += precos[bebida];
    return total;
  };

  const confirmarPedido = () => {
    if (!produto || !bebida) {
      Alert.alert("Atenção", "Por favor, selecione um produto e uma bebida antes de confirmar!");
      return;
    }
    Alert.alert(
      "Resumo do Pedido",
      `Produto: ${produto}\nBebida: ${bebida}\nTotal a pagar: R$ ${calcularTotal().toFixed(2)}`,
      [{ text: "OK" }]
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Fast Food App</Text>

      <View style={styles.cardComida}>
        <Text style={styles.label}>Escolha o seu Produto:</Text>
        <Picker
          selectedValue={produto}
          onValueChange={(itemValue) => setProduto(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione..." value="" />
          <Picker.Item label="Hambúrguer - R$ 25,00" value="Hambúrguer" />
          <Picker.Item label="Pizza - R$ 40,00" value="Pizza" />
          <Picker.Item label="Hot Dog - R$ 15,00" value="Hot Dog" />
        </Picker>
        {produto !== '' && (
          <Image source={{ uri: imagens[produto] }} style={styles.image} />
        )}
      </View>

      <View style={styles.cardBebida}>
        <Text style={styles.label}>Escolha a sua Bebida:</Text>
        <Picker
          selectedValue={bebida}
          onValueChange={(itemValue) => setBebida(itemValue)}
          style={styles.picker}
        >
          <Picker.Item label="Selecione..." value="" />
          <Picker.Item label="Refrigerante - R$ 8,00" value="Refrigerante" />
          <Picker.Item label="Suco - R$ 10,00" value="Suco" />
          <Picker.Item label="Água - R$ 5,00" value="Água" />
        </Picker>
        {bebida !== '' && (
          <Image source={{ uri: imagens[bebida] }} style={styles.image} />
        )}
      </View>

      <View style={styles.summaryContainer}>
        <Text style={styles.summaryText}>
          Pedido: {produto ? produto : '...'} + {bebida ? bebida : '...'}
        </Text>
        <Text style={styles.totalText}>
          Total: R$ {calcularTotal().toFixed(2)}
        </Text>
      </View>

      <Button title="Confirmar pedido" color="#E63946" onPress={confirmarPedido} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F1FAEE',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 20,
  },
  cardComida: {
    width: '100%',
    backgroundColor: '#FFE5D9',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    alignItems: 'center',
  },
  cardBebida: {
    width: '100%',
    backgroundColor: '#D8E2DC',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  picker: {
    height: 50,
    width: '100%',
    backgroundColor: '#FFF',
    borderRadius: 5,
    marginBottom: 10,
  },
  image: {
    width: 100,
    height: 100,
    resizeMode: 'contain',
    marginTop: 10,
  },
  summaryContainer: {
    width: '100%',
    backgroundColor: '#A8DADC',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  summaryText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D3557',
    marginBottom: 10,
    textAlign: 'center',
  },
  totalText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E63946',
  },
});