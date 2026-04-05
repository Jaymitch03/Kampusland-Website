import React from 'react'
import KampuslandPage from './pages/KampuslandPage'
import Playground from './pages/Playground'

const App: React.FC = () => {
  const qp = new URLSearchParams(window.location.search)
  const isPlayground = qp.get('playground') === '1'
  return isPlayground ? <Playground /> : <KampuslandPage />
}

export default App
