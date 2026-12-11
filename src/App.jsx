
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Auth from './pages/Auth'
import Activities from './user/pages/Activities'
import Dashboard from './user/pages/Dashboard'
import Leaderboard from './user/pages/Leaderboard'
import Profile from './user/pages/Profile'
import AdminDashboard from './admin/pages/AdminDashboard'
import Footer from './components/Footer'
import Achivements from './user/pages/Achivements'
import PageNF from './pages/PageNF'
import Users from './admin/pages/Users'
import AdminActivities from './admin/pages/AdminActivities'
import Challenges from './admin/pages/Challenges'
import Report from './admin/pages/Report'
import VolunteerDashboard from './Voulanteer/Pages/VolunteerDashboard'
import VolunteerCollection from './Voulanteer/Pages/VolunteerCollection'
import VolunteerCollectionStatus from './Voulanteer/Pages/VolunteerCollectionStatus'
import VolunteerCollectionhistory from './Voulanteer/Pages/VolunteerCollectionhistory'
import VolunteerProfile from './Voulanteer/Pages/VolunteerProfile'
import PaymentSuccess from './user/pages/PaymentSuccess'
import PayFail from './user/pages/PayFail'
import CollectorInfo from './admin/pages/CollectorInfo'


function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth insideRegister />} />

        {/* User routes */}
        <Route path='/activities' element={<Activities />} />
        <Route path='/achievements' element={<Achivements />} />
        <Route path='/leaderboard' element={<Leaderboard />} />
        <Route path='/paymentsuccess' element={<PaymentSuccess/>} />
        <Route path='/payfail' element={<PayFail/>} />
       
        <Route path='/profile' element={<Profile />} />

        {/* Admin route */}
        <Route path='/admindashboard' element={<AdminDashboard />} />
        <Route path='/users' element={<Users/>}/>
        <Route path='/adminactivities' element={<AdminActivities/>}/>
        <Route path='/challenges' element={<Challenges/>}/>
        <Route path='/report' element={<Report/>}/>
        <Route path='/admin/collectorinfo' element={<CollectorInfo/>} />


        {/* volanteer */}
        <Route path='/volunteerdashboard' element={<VolunteerDashboard/>}/>
        <Route path='/volunteercollection' element={<VolunteerCollection/>}/>
        <Route path='/volunteercollectionstatus' element={<VolunteerCollectionStatus/>}/>
        <Route path='/volunteercollectionhistory' element={<VolunteerCollectionhistory/>}/>
        <Route path='/volunteerprofile' element={<VolunteerProfile/>}/>
        


        {/* Page Not Found */}
        <Route path='*' element={<PageNF/>} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
