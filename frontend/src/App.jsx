import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import TerrorSystem from './components/TerrorDataSystem/TerrorSystem';
import TerrorQuiz from './components/TerrorDataQuiz/TerrorQuiz';
import { AppProvider } from './context/appProvider';

function App() {

  return (
    <>
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path='/terror'>
            <Route path='System' element={< TerrorSystem />}/>
            <Route path='Quiz' element={< TerrorQuiz />}/>
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
    </>
  )
}

export default App
