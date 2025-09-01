"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    // Mock authentication
    if (password === "123!@#admin") {
      window.location.href = "/dashboard";
    } else {
      setErr("Invalid password.");
    }
  }

  return (
    <main className="min-h-screen w-full flex items-center justify-center bg-gradient-animated animate-gradient-x bg-[length:200%_200%]">
      <form
        onSubmit={handleLogin}
        className="bg-white/70 rounded-xl shadow-lg p-8 flex flex-col gap-4 w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-2">Admin Login</h2>
        <input
          type="email"
          required
          placeholder="Email"
          className="border rounded px-3 py-2"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          type="password"
          required
          placeholder="Password"
          className="border rounded px-3 py-2"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        {err && <div className="text-red-500 text-sm text-center">{err}</div>}
        <Button type="submit">Login</Button>
      </form>
    </main>
  );
}