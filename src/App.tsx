import './App.css'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import useAppContext from './hooks/useAppContext'
import useUser from './hooks/useUser'

import GuestRoutes from './utils/routes/GuestRoutes'
import UserRoutes from './utils/routes/UserRoutes'

import RegisterScreen from './pages/auth/RegisterScreen'
import LoginScreen from './pages/auth/LoginScreen'
import LoadingScreen from './pages/LoadingScreen'
import UploadScreen from './pages/UploadScreen'
import CatalogScreen from './pages/CatalogScreen'
import AuthCallback from './pages/auth/Callback'
import UnverifiedScreen from './pages/auth/UnverifiedScreen'
import ResetScreen from './pages/auth/ResetScreen'

function App() {
  const { setUser } = useAppContext();
  const { isLoading, isError, data } = useUser();

  if (isLoading) return <LoadingScreen />;

  if (isError) localStorage.removeItem('accessToken'), setUser(null);

  if (data && !data?.data.user.verified) return <UnverifiedScreen />

  return (
    <BrowserRouter>
    
      <Routes>

        {/* <Route index element={} /> */}

        <Route element={<GuestRoutes />}>          
          <Route path='/register' element={<RegisterScreen />} /> 
          <Route path='/login' element={<LoginScreen />} /> 
          <Route path='/auth/callback' element={<AuthCallback />} />
          <Route path='/reset' element={<ResetScreen />} />
        </Route>

        
        <Route element={<UserRoutes />}>          
          <Route path='/upload' element={<UploadScreen />} /> 
          <Route path='/catalog' element={<CatalogScreen />} /> 
        </Route>

        <Route path='*' element={<Navigate to='/login' />} />

      </Routes>
    
    </BrowserRouter>
  )
}

export default App
