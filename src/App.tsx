import "./App.css";
import { useState } from "react";

type Aluno = { nome: string };
type Turma = { nome: string; alunos: Aluno[] };

const turmas: Turma[] = [
  {
    nome: "Turma Iniciante",
    alunos: [
      { nome: "Gisele Silverio" },
      { nome: "Natalia Silva" },
      { nome: "Carol da Silva" },
    ],
  },
  {
    nome: "Turma Avançada",
    alunos: [
      { nome: "Maria Oliveira" },
      { nome: "Fernanda Souza" },
    ],
  },
];

// Dias simulados: apenas terça e quinta
const diasDoMes = [2, 4, 9, 11, 16, 18, 23, 25, 30];

function App() {
  const [turmaSelecionada, setTurmaSelecionada] = useState<Turma | null>(null);
  const [presencas, setPresencas] = useState<{ [key: string]: string }>({});
  const [mensagem, setMensagem] = useState<string>("");

  const marcar = (aluno: string, dia: number, valor: string) => {
    const chave = `${aluno}-${dia}`;
    setPresencas({ ...presencas, [chave]: valor });

    setMensagem(
      valor === "P"
        ? `${aluno} marcado como Presente no dia ${dia}`
        : valor === "F"
        ? `${aluno} marcado como Falta no dia ${dia}`
        : `${aluno} limpo no dia ${dia}`
    );

    setTimeout(() => setMensagem(""), 3000);
  };

  return (
    <div className="App">
      {!turmaSelecionada ? (
        <div className="turmas">
          <h1 className="logo">Estúdio DV</h1>
          <p>Selecione uma turma para fazer a chamada:</p>
          {turmas.map((turma) => (
            <button
              key={turma.nome}
              className={`turma-btn ${turma.nome.includes("Iniciante") ? "iniciante" : "avancada"}`}
              onClick={() => setTurmaSelecionada(turma)}
            >
              {turma.nome}
            </button>
          ))}
        </div>
      ) : (
        <div className="chamada">
          <button className="voltar" onClick={() => setTurmaSelecionada(null)}>
            ← Voltar
          </button>
          <h2>{turmaSelecionada.nome}</h2>
          <div className="tabela-container">
            <table>
              <thead>
                <tr>
                  <th>Aluno</th>
                  {diasDoMes.map((dia) => (
                    <th key={dia}>{dia}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {turmaSelecionada.alunos.map((aluno) => (
                  <tr key={aluno.nome}>
                    <td>{aluno.nome}</td>
                    {diasDoMes.map((dia) => {
                      const chave = `${aluno.nome}-${dia}`;
                      return (
                        <td key={dia}>
                          <button
                            className={
                              presencas[chave] === "P"
                                ? "presente"
                                : presencas[chave] === "F"
                                ? "falta"
                                : ""
                            }
                            onClick={() =>
                              marcar(
                                aluno.nome,
                                dia,
                                presencas[chave] === "P"
                                  ? "F"
                                  : presencas[chave] === "F"
                                  ? ""
                                  : "P"
                              )
                            }
                          >
                            {presencas[chave] === "P"
                              ? "✔"
                              : presencas[chave] === "F"
                              ? "✖"
                              : ""}
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {mensagem && (
        <div
          className={`snackbar ${
            mensagem.includes("Presente")
              ? "presente"
              : mensagem.includes("Falta")
              ? "falta"
              : "limpo"
          }`}
        >
          {mensagem}
        </div>
      )}
    </div>
  );
}

export default App;
