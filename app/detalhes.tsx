import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, Button } from "react-native";
import { questoes } from "../assets/mockups/quizexpo";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(187, 187, 187, 1)",
    padding: 16,
  },
  pergunta: {
    fontWeight: "bold",
    fontSize: 22,
    color: "rgba(0, 0, 0, 1)",
    marginBottom: 24,
    textAlign: "center"
  },
  resposta: {
    fontSize: 18,
    backgroundColor: "rgba(255, 255, 255, 1)",
    marginVertical: 8,
    padding: 16,
    borderRadius: 8,
    width: "100%",
    textAlign: "center"
  },
  selecionada: {
    borderWidth: 2,
    borderColor: "rgba(221, 228, 233, 1)"
  },
  correta: {
    backgroundColor: "#00a700ff",
  },
  errada: {
    backgroundColor: "#ca0000ff",
  },
  resultado: {
    fontSize: 24,
    fontWeight: "bold",
    color: "rgba(68, 233, 255, 1)",
    marginBottom: 24,
    textAlign: "center"
  }
});

export default function Quiz() {
  const [indice, setIndice] = useState(0);
  const [acertos, setAcertos] = useState(0);
  const [selecionada, setSelecionada] = useState<number | null>(null);
  const [finalizado, setFinalizado] = useState(false);

  const questao = questoes[indice];

  function responder(index: number) {
    setSelecionada(index);
    if (index + 1 === questao.certa) {
      setAcertos(acertos + 1);
    }
  }

  function proxima() {
    if (indice + 1 < questoes.length) {
      setIndice(indice + 1);
      setSelecionada(null);
    } else {
      setFinalizado(true);
    }
  }

  function reiniciar() {
    setIndice(0);
    setAcertos(0);
    setSelecionada(null);
    setFinalizado(false);
  }

  if (finalizado) {
    return (
      <View style={styles.container}>
        <Text style={styles.resultado}>
          Você acertou {acertos} de {questoes.length} questões!
        </Text>
        <Button title="Reiniciar Quiz" color="rgba(51, 116, 136, 1)" onPress={reiniciar} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.pergunta}>{questao.pergunta}</Text>
      {questao.respostas.map((resp, idx) => (
        <TouchableOpacity
          key={idx}
          style={[
            styles.resposta,
            selecionada === idx && styles.selecionada,
            selecionada !== null &&
              (idx + 1 === questao.certa
                ? styles.correta
                : selecionada === idx
                ? styles.errada
                : null)
          ]}
          disabled={selecionada !== null}
          onPress={() => responder(idx)}
        >
          <Text>{resp}</Text>
        </TouchableOpacity>
      ))}
      {selecionada !== null && (
        <Button title={indice + 1 === questoes.length ? "Finalizar" : "Próxima"} color="rgba(51, 116, 136, 1)" onPress={proxima} />
      )}
    </View>
  );
}