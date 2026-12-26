import { Route } from 'react-router-dom'
import HomePage from './pages/client-page/homePage'

function App() {

  return (
    <BrowserRouter>
      <Routes path="/">
        <Route path="/" element={<HomePage />} />

        <Route path="/admin/*" element={<AdminPage />} />

        <Route path="/*" element={
          <div className="w-full h-screen bg-blue-900 relative">
            <h1 className="text-white text=[50px] p-[10px]">
              Page Not Found
            </h1>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
