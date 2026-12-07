  import Login from './components/Auth/Login';
  import AdminDashboard from './components/admin/AdminDashboard';
  import ChauffeurDashboard from './components/chauffeur/ChauffeurDashboard';
  import CamionList from './components/admin/camions/CamionList';
  import {Routes, Route, Navigate} from 'react-router-dom';
  import ProtectedRoute from '../src/routes/ProtectedRoute';
  import { AuthProvider } from './context/AuthContext';
  import {useAuth} from './hooks/useAuth';
  import RemorqueListPage from './components/admin/remorque/RemorqueListPage';
  import RemorqueDetails from './components/admin/remorque/RemorqueDetails';
  import CamionDetails from './components/admin/camions/CamionDetails';
  import TrajetList from './components/admin/trajets/TrajetList';
  import { Provider } from "react-redux";
  import {store} from './redux/store';

  // import Register from './components/Auth/Register';


function AppRoutes() {

    const { user } = useAuth();

    return (
        <Routes>

            <Route
                path="/login"
                element={
                    user
                        ? <Navigate
                            to={user.role === 'admin' ? '/admin' : '/chauffeur'}
                            replace
                        />
                        : <Login />
                }
            />

            <Route
                path="/admin"
                element={
                    <ProtectedRoute
                        user={user}
                        allowedRoles={['admin']}
                    >
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            >
                  <Route index element={<h2>Dashboard-admin</h2>} />
                  <Route path="camions" element={<CamionList />} />
                  <Route path="remorques" element={<RemorqueListPage />} />
                  <Route path="users" element={<h2>Gestion utilisateurs </h2>} />
                  <Route path="remorques/:id" element={<RemorqueDetails />}/>
                  <Route path="camions/:id" element={<CamionDetails />} />
                  <Route path="trajets" element={<TrajetList />}/>

            </Route>

            <Route
                path="/chauffeur"
                element={
                    <ProtectedRoute
                        user={user}
                        allowedRoles={['chauffeur']}
                    >
                        <ChauffeurDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/"
                element={<Navigate to="/login" replace />}
            />

           
        </Routes>
    );
}

  function App() {

    return (
        <Provider store={store}>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </Provider>
      
    )
  }

  export default App;
