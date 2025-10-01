import { StyleSheet, Text, Alert } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';


// Aqui não precisa de "{ MeuBotao }", porque ele é "export default"
import MeuBotao from './components/MeuBotao';

function Saudacao() {
  return (
    <Text>Olá, Mundo!</Text>
  );

}

function SaudacaoParametroEntrada(props) {
  return (
    <Text>Olá, Mundo! Olá, {props.nome}!</Text>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>

        <Saudacao />

        <SaudacaoParametroEntrada nome="Victor" />

        <MeuBotao
          titulo="Clique aqui"
          clique={() => Alert.alert('Clique', 'Botão pressionado!')} // geralmente manteríamos o padrão onPress
        />

        <MeuBotao style={styles.botaoReestilizado} // tem que alterar o "style"= do componente
          titulo="Clique aqui botão 2"
          clique={() => Alert.alert('Clique', 'Botão pressionado!')} // geralmente manteríamos o padrão onPress
        />

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botaoReestilizado: { 
    backgroundColor: '#10B981'
  },
});
