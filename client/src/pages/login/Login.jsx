import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const Login = () => {
  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });
  const [err, setErr] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(inputs);
      navigate("/");
    } catch (err) {
      setErr(err.response.data);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(60,38,131,0.35),_rgba(3,6,20,0.95))] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-12 lg:flex-row lg:items-center">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/80">
            <Sparkles className="h-4 w-4 text-pink-400" />
            LamaSocial Beta
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight lg:text-5xl">
              Reconnect with your circle, curated for the night owl in you.
            </h1>
            <p className="text-white/70">
              Login to continue sharing stories, cheering on your friends, and keeping your creative energy flowing across every device.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-white/70 sm:grid-cols-2">
            {["Dark-mode native UI", "Realtime feed & stories", "Secure sessions", "Cross-device sync"].map((chip) => (
              <span key={chip} className="rounded-full border border-white/10 px-4 py-2">
                {chip}
              </span>
            ))}
          </div>
        </div>

        <div className="flex w-full max-w-md flex-1">
          <Card className="w-full border-white/10 bg-white/5 text-white backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Welcome back</CardTitle>
              <CardDescription className="text-white/70">
                Enter your credentials to access your account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form className="flex flex-col gap-4">
                <div className="space-y-2">
                  <label className="text-sm text-white/80" htmlFor="username">
                    Username
                  </label>
                  <Input
                    id="username"
                    type="text"
                    placeholder="@lamaverse"
                    name="username"
                    onChange={handleChange}
                    className="border-white/10 bg-black/20 placeholder:text-white/40"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/80" htmlFor="password">
                    Password
                  </label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    name="password"
                    onChange={handleChange}
                    className="border-white/10 bg-black/20 placeholder:text-white/40"
                  />
                </div>
                {err && <span className="text-sm text-red-300">{err}</span>}
                <Button onClick={handleLogin} className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/30">
                  Login
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 text-center text-sm text-white/70">
              <p>
                Don't have an account?{" "}
                <Link to="/register" className="font-medium text-pink-300">
                  Register here
                </Link>
              </p>
              <p className="text-xs text-white/40">Secured with JWT + HTTP-only cookies</p>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Login;
