import { RouterProvider } from 'react-router-dom'
import { routes } from './app.routes.jsx'
import { useAuth } from '../features/auth/hook/useAuth.js'
import { useEffect } from 'react';

function App() {
  const { handleGetMe } = useAuth();

  // handleGetMe();
  useEffect(() => {
    handleGetMe();
  }, []);
  return (
  <RouterProvider router={routes} />
);
}

export default App
