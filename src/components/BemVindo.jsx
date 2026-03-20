import { useHabits } from '../contexts/HabitsContext'
function BemVindo({ nomeUsuario }) {
  const { habits } = useHabits()

  // Estado derivado — calculado na hora, sempre atualizado
  const totalHabitos  = habits.length
  const habitosAtivos = habits.filter(h => h.ativo).length

  return (
    <div>
      <h2>Olá, {nomeUsuario.toUpperCase()}!</h2>
      <p>Você tem <strong>{totalHabitos}</strong> hábito(s) cadastrado(s).</p>
      <p><strong>{habitosAtivos}</strong> ativo(s) no momento.</p>
    </div>
  )
}




// const BemVindo = ({ nomeUsuario, totalHabitos }) => {
//   const nomeFormatado = nomeUsuario.toUpperCase();
//   const mensagem = totalHabitos > 0
//   ? `Você tem ${totalHabitos} hábito(s) cadastrado(s).`
//     : "Nenhum hábito cadastrado ainda. Que tal começar?";


//   return (
//     <div>
//       <h2>Olá, {nomeFormatado}!</h2>
//       <p>{mensagem}</p>
//       <p>Média diária: {(totalHabitos * 30).toFixed(0)} atividades por mês</p>
//     </div>
//   );
// };

export default BemVindo