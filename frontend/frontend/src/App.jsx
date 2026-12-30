import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import LandingPage from './pages/LandingPage';
import AppHeader from './components/AppHeader';

const Register = lazy(() => import('./pages/Register'));
const Login = lazy(() => import('./pages/Login'));
const Profile = lazy(() => import('./pages/Profile'));
const EditProfile = lazy(() => import('./pages/EditProfile'));
const Feed = lazy(() => import('./pages/Feed'));
const UserProfile = lazy(() => import('./pages/UserProfile'));

function Communities() {
    return (
        <div className="communities-page">
            <AppHeader />
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Suspense fallback={<p>Carregando...</p>}>
                <Routes>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/profile/edit" element={<EditProfile />} />
                  <Route path="/feed" element={<Feed />} />
                  <Route path="/usuarios/:username" element={<UserProfile />} />
                  <Route path="/comunidades" element={<Communities />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}

export default App;