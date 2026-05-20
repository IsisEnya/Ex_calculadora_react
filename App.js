import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';
import { Provider as PaperProvider, Text, Button, Surface } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

const buttons = [
  ['7', '8', '9', '÷'],
  ['4', '5', '6', '×'],
  ['1', '2', '3', '-'],
  ['0', '.', '=', '+']
];

export default function App() {
  const [expression, setExpression] = useState('');
  const [display, setDisplay] = useState('𓂀 0');

  const updateDisplay = (next) => {
    setExpression(next);
    setDisplay(next || '𓂀 0');
  };

  const addSymbol = (symbol) => {
    if (symbol === '=') {
      calculateResult();
      return;
    }

    const next = expression + symbol;
    updateDisplay(next);
  };

  const clearAll = () => {
    setExpression('');
    setDisplay('𓂀 0');
  };

  const calculateResult = () => {
    if (!expression) return;
    try {
      const sanitized = expression.replace(/×/g, '*').replace(/÷/g, '/');
      const result = eval(sanitized);
      updateDisplay(String(result));
    } catch (error) {
      setDisplay('Erro');
    }
  };

  return (
    <PaperProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="auto" />
        <Text style={styles.title}>𓂀 𓂀 𓂀 Calculadora Hieroglifo</Text>
        <Surface style={styles.screen} elevation={4}>
          <Text style={styles.screenText}>{display}</Text>
        </Surface>

        <View style={styles.row}>
          <Button mode="contained" onPress={clearAll} style={styles.actionButton} labelStyle={styles.buttonLabel}>
            AC
          </Button>
        </View>

        {buttons.map((row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.row}>
            {row.map((label) => (
              <Button
                key={label}
                mode={label === '=' ? 'contained' : 'outlined'}
                onPress={() => addSymbol(label)}
                style={styles.button}
                labelStyle={styles.buttonLabel}
              >
                {label}
              </Button>
            ))}
          </View>
        ))}
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#121212',
  },
  title: {
    fontSize: 22,
    color: '#e4d4a6',
    textAlign: 'center',
    marginBottom: 20,
  },
  screen: {
    backgroundColor: '#1e1e1e',
    borderRadius: 14,
    padding: 20,
    marginBottom: 20,
  },
  screenText: {
    fontSize: 36,
    color: '#f5f5f5',
    textAlign: 'right',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  button: {
    flex: 1,
    marginHorizontal: 4,
    minHeight: 64,
    justifyContent: 'center',
  },
  actionButton: {
    flex: 1,
    minHeight: 56,
    justifyContent: 'center',
    backgroundColor: '#b54f44',
  },
  buttonLabel: {
    fontSize: 18,
  },
});
