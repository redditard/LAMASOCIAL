import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import LeftBar from "./components/leftBar/LeftBar";
import RightBar from "./components/rightBar/RightBar";
import Home from "./pages/home/Home";
import Profile from "./pages/profile/Profile";
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";
import Friends from "./pages/friends/Friends";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useContext, useRef } from "react";
import { AuthContext } from "./context/auth-context";
import { ThemeContext } from "./context/theme-context";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  const { currentUser } = useContext(AuthContext);
  const queryClientRef = useRef();

  if (!queryClientRef.current) {
    queryClientRef.current = new QueryClient();
  }

  const Layout = () => {
    const { theme } = useContext(ThemeContext);

    return (
      <div
        className="min-h-screen"
        data-theme={theme}
        style={{ background: "var(--app-bg)", color: "var(--text-primary)" }}
      >
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 pb-10 pt-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[260px_minmax(0,1fr)_280px]">
            <LeftBar />
            <main className="w-full">
              <div className="rounded-3xl p-4">
                <Outlet />
              </div>
            </main>
            <RightBar />
          </div>
        </div>
      </div>
    );
  };

  const ProtectedRoute = ({ children }) => {
    if (!currentUser) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <Layout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/profile/:id",
          element: <Profile />,
        },
        {
          path: "/friends",
          element: <Friends />,
        },
      ],
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    },
  ]);

  return (
    <QueryClientProvider client={queryClientRef.current}>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
