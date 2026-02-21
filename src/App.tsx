import { useGame } from './state/GameContext'
import { SetupScreen } from './components/setup/SetupScreen'
import { GameScreen } from './components/game/GameScreen'
import { SummaryScreen } from './components/summary/SummaryScreen'

function App() {
  const { state } = useGame()

  if (state.phase === 'setup') return <SetupScreen />
  if (state.phase === 'game') return <GameScreen />
  return <SummaryScreen />
}

export default App
