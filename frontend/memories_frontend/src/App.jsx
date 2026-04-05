import './App.css'
import { Outlet } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'

import {ToastContainer} from 'react-toastify'

import 'react-toastify/dist/ReactToastify.css'



function App() {

  return (
    <div className="App">

    <ToastContainer position='top-right'
    autoClose={5000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
    theme='light'>

    </ToastContainer>

      <NavBar></NavBar>

      <div className="container">
        <Outlet/>
      </div>

      <Footer></Footer>


    </div>
  )
}

export default App
