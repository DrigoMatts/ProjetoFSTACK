import Footer from './components/Footer'
import Header from './components/Header'
import './App.css'
import BemVindo from './components/BemVindo'
import SecaoHabitos from './components/SecaoHabits'
import HabitList from './components/HabitList'
import Contador from './components/contador'
import { HabitsProvider } from './contexts/HabitsContext'

function App() {

 return (
  <HabitsProvider>
   <div>
     <Header titulo="My Daily Habits" descricao="Construindo uma rotina melhor." />
     <BemVindo nomeUsuario="turma iteam" />
     <SecaoHabitos titulo="Meus Hábitos">
       <HabitList />
     </SecaoHabitos>
     <Footer />
   </div>
  </HabitsProvider>
 )
}
 export default App