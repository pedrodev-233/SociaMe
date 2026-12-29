import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Register from './pages/Register';
import Login from './pages/Login';
import Profile from './pages/Profile';
import EditProfile from './pages/EditProfile';
import Feed from './pages/Feed';
import UserProfile from './pages/UserProfile';
import AppHeader from './components/AppHeader';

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
        </BrowserRouter>
    );
}

export default App;