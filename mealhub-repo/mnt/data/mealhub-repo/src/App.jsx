import { Navigate, Route, Routes } from 'react-router-dom';
import AppNavbar from './components/AppNavbar';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RecipeDetailsPage from './pages/RecipeDetailsPage';
import SavedRecipesPage from './pages/SavedRecipesPage';
import { useAuth } from './context/AuthContext';

function App() {
  const { currentUser } = useAuth();

  return (
    <div className="app-shell bg-light min-vh-100">
      <AppNavbar />
      <main className="container py-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/recipe/:id" element={<RecipeDetailsPage />} />
          <Route
            path="/saved"
            element={currentUser ? <SavedRecipesPage /> : <Navigate to="/login" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
