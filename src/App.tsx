import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./auth/Login"
import { Cart, DoctorDashboard, DoctorSearch, LandingPage, NotFound, PatientDashboard, Payment, Phamacy } from "./pages"
import SignUp from "./auth/SignUp"

const App = () => {
  return (
    <div>

      <main>
        <Router>

          <Routes>
            <Route path="login" element={<Login />} />
            <Route path="sign-up" element={<SignUp />} />
          </Routes>

          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='doctor' element={<DoctorDashboard />} />
            <Route path='patient' element={<PatientDashboard />} />
            <Route path='search' element={<DoctorSearch />} />
            <Route path='payment' element={<Payment />} />
            <Route path='phamacy' element={<Phamacy />} />
            <Route path='cart' element={<Cart />} />
            <Route path='not-found' element={<NotFound />} />
          </Routes>
          
        </Router>
      </main>
    </div>
  )
}
export default App