import './App.css'
import Sidebar from './components/sidebar'
import TopPanel from './components/topPanel'
import Card from './components/Card'

export default function App() {
  return (
    <div className="page">
      <Sidebar />
      <main className="main">
        <TopPanel />

        <section className="cards">
          <Card title="TITULO" />
          <Card title="TITULO" />
          <Card title="TITULO" />
        </section>
      </main>
    </div>  
  )
}