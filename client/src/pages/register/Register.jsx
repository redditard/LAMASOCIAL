import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { makeRequest } from "../../axios";
import { Sparkles } from "lucide-react";

const Register = () => {
  const [inputs, setInputs] = useState({
    username: "",
    email: "",
    password: "",
    name: "",
  });
  const [err, setErr] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    try {
      await makeRequest.post("/auth/register", inputs);
      navigate("/login");
    } catch (err) {
      const message =
        err?.response?.data || err?.message || "Something went wrong!";
      setErr(typeof message === "string" ? message : JSON.stringify(message));
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(60,38,131,0.35),_rgba(3,6,20,0.95))] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-10 px-6 py-12 lg:flex-row lg:items-center">
        <div className="flex w-full max-w-md flex-1 order-2 lg:order-1">
          <Card className="w-full border-white/10 bg-white/5 text-white backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="text-2xl">Create your space</CardTitle>
              <CardDescription className="text-white/70">
                Craft a profile, curate your feed, and join your crew.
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
                  <label className="text-sm text-white/80" htmlFor="name">
                    Display Name
                  </label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Ava Mercury"
                    name="name"
                    onChange={handleChange}
                    className="border-white/10 bg-black/20 placeholder:text-white/40"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-white/80" htmlFor="email">
                    Email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@lamasocial.com"
                    name="email"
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
                <Button onClick={handleClick} className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg shadow-pink-500/30">
                  Create account
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex flex-col space-y-4 text-center text-sm text-white/70">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="font-medium text-pink-300">
                  Login here
                </Link>
              </p>
              <p className="text-xs text-white/40">Instant access • Cancel anytime</p>
            </CardFooter>
          </Card>
        </div>

        <div className="order-1 flex-1 space-y-6 lg:order-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.4em] text-white/80">
            <Sparkles className="h-4 w-4 text-pink-400" />
            Creator-first onboarding
          </div>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold leading-tight lg:text-5xl">
              Join the LamaSocial collective.
            </h1>
            <p className="text-white/70">
              Your feed, your vibe. Follow collaborators, co-create stories, and keep your trusted circle close with privacy-first tooling.
            </p>
          </div>
          <div className="grid gap-3 text-sm text-white/70 sm:grid-cols-2">
            {["Personalized dashboards", "Infinite dark gradients", "Secure auth", "Community badges"].map((chip) => (
              <span key={chip} className="rounded-full border border-white/10 px-4 py-2">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
