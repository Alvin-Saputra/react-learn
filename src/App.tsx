
import './App.css'
import RoomCatalog from './views/RoomCatalogss'

function App() {
  // const [count, setCount] = useState(0)

  return (
  <div className="min-h-screen bg-gray-50">
      {/* Membungkus katalog di dalam layout utama. 
         Di React, kita tidak perlu "register" komponen seperti di Vue.
      */}
      <main>
        <RoomCatalog />
      </main>
    </div>
  )
}

export default App
