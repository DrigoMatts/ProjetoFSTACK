import { useEffect, useState, useRef } from "react";
import HabitCard from "./HabitCard";
import { useHabits } from "../contexts/HabitsContext";

function HabitList() {
  // Hábitos e funções vêm do contexto — não do useState local
  const { habits, adicionarHabit, removerHabit } = useHabits();

  // Estado de UI — continua local (só o formulário usa)
  const [form, setForm] = useState({
    novoNome: "",
    novaDescricao: "",
    novaCategoria: "",
    novaMeta: "7",
  });
  const [erroNome, setErroNome] = useState("");
  const nomeInputRef = useRef(null);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (name === "novoNome") {
      if (value.length > 0 && value.length < 3) {
        setErroNome("O nome deve ter pelo menos 3 caracteres.");
      } else {
        setErroNome("");
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.novoNome.trim() || erroNome) {
      nomeInputRef.current?.focus();
      return;
    }
    const novoHabit = {
      id: Date.now(),
      nome: form.novoNome,
      descricao: form.novaDescricao,
      categoria: form.novaCategoria || "Geral",
      meta: parseInt(form.novaMeta) || 7,
      ativo: true,
      diasFeitos: 0,
    };
    adicionarHabit(novoHabit); // ← função do contexto
    setForm({
      novoNome: "",
      novaDescricao: "",
      novaCategoria: "",
      novaMeta: "7",
    });
    setErroNome("");
    nomeInputRef.current?.focus();
  };

  if (!habits) return null;

  return (
    <section>
      <form onSubmit={handleSubmit} className="habit-form">
        <div>
          <label>
            Nome do hábito *
            <input
              type="text"
              name="novoNome"
              value={form.novoNome}
              onChange={handleChange}
              ref={nomeInputRef}
            />
          </label>
          {erroNome && (
            <p style={{ color: "red", fontSize: "0.8rem" }}>{erroNome}</p>
          )}
        </div>
        <div>
          <label>
            Descrição
            <input
              type="text"
              name="novaDescricao"
              value={form.novaDescricao}
              onChange={handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Categoria
            <input
              type="text"
              name="novaCategoria"
              value={form.novaCategoria}
              onChange={handleChange}
            />
          </label>
        </div>
        <div>
          <label>
            Meta (dias por semana)
            <input
              type="number"
              name="novaMeta"
              min="1"
              max="7"
              value={form.novaMeta}
              onChange={handleChange}
            />
          </label>
        </div>
        <button type="submit">Adicionar hábito</button>
      </form>

      {habits.length === 0 && (
        <p>Nenhum hábito cadastrado ainda. Que tal começar?</p>
      )}

      <ul>
        {habits.map((habit) => (
          <HabitCard
            key={habit.id}
            nome={habit.nome}
            descricao={habit.descricao}
            categoria={habit.categoria}
            meta={habit.meta}
            ativo={habit.ativo}
            diasFeitos={habit.diasFeitos}
            onRemover={() => removerHabit(habit.id)}
          />
        ))}
      </ul>
    </section>
  );
}

//   localStorage.setItem('my-daily-habits', JSON.stringify(habits)) })

//   if (!stored) return [
//     { id: 1, nome: 'Exercício',  descricao: 'Treino de força',   meta: 5, ativo: true,  diasFeitos: 5 },
//     { id: 2, nome: 'Leitura',    descricao: 'Livro ou artigo',   meta: 7, ativo: true,  diasFeitos: 3 },
//     { id: 3, nome: 'Meditação',  descricao: 'Respiração e foco', meta: 7, ativo: false, diasFeitos: 0 },
//     { id: 4, nome: 'Hidratação', descricao: 'Beber 2L de água',  meta: 7, ativo: true,  diasFeitos: 6 },
//   ]

//   // Se há dados salvos — tenta fazer o parse
//   try {
//     return JSON.parse(stored)
//   } catch {
//     // Se o JSON estiver corrompido — volta pro array inicial
//     return []
//   }
// })

// const limparHistorico = () => {
//   localStorage.removeItem('my-daily-habits')
//   setHabits([
//     { id: 1, nome: 'Exercício', descricao: 'Treino de força', meta: 5, ativo: true, diasFeitos: 5 },
//     // ... hábitos iniciais
//   ])
// }

// // No return:

// <button onClick={limparHistorico}>Limpar histórico</button>

export default HabitList;
