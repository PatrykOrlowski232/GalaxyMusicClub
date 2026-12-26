"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useMockAuth";

type Profile = {
  displayName: string | null;
  bio: string | null;
  interests: string | null;
  musicPrefs: string | null;
  phone: string | null;
  phoneVerified: boolean;
  emailVerified: boolean;
  ageConfirmed: boolean;
  avatarUrl: string | null;
};

type Payment = {
  lobbyId: number;
  title: string;
  amount: number | null;
  status: string;
  ticketCode: string | null;
};

export function LobbyProfileCard() {
  const { user, logout } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");

  useEffect(() => {
    if (!user) return;
    void (async () => {
      const [profileRes, payRes] = await Promise.all([
        fetch("/api/me/profile", { credentials: "include" }),
        fetch("/api/me/lobby-payments", { credentials: "include" }),
      ]);
      if (profileRes.ok) {
        const data = await profileRes.json();
        setProfile(data.profile);
        setPhone(data.profile?.phone ?? "");
      }
      if (payRes.ok) {
        const data = await payRes.json();
        setPayments(data.payments ?? []);
      }
    })();
  }, [user]);

  async function save(form: FormData) {
    const res = await fetch("/api/me/profile", {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        displayName: String(form.get("displayName") ?? ""),
        bio: String(form.get("bio") ?? ""),
        interests: String(form.get("interests") ?? ""),
        musicPrefs: String(form.get("musicPrefs") ?? ""),
        avatarUrl: String(form.get("avatarUrl") ?? ""),
        ageConfirmed: form.get("ageConfirmed") === "on",
      }),
    });
    const data = await res.json();
    setMsg(res.ok ? "Zapisano profil." : (data.error ?? "Nie zapisano profilu."));
    if (res.ok) setProfile(data.profile);
  }

  if (!user || !profile) return null;

  return (
    <div className="mt-8 space-y-6">
      <form
        className="space-y-3 border border-white/10 p-5"
        onSubmit={(e) => {
          e.preventDefault();
          void save(new FormData(e.currentTarget));
        }}
      >
        <p className="text-xs tracking-[0.25em] text-lobby-red-soft uppercase">Profil Lobby</p>
        <input name="displayName" defaultValue={profile.displayName ?? ""} placeholder="Imię lub nick" className="w-full border border-white/15 bg-black px-3 py-2 text-sm" />
        <input name="avatarUrl" defaultValue={profile.avatarUrl ?? ""} placeholder="Link do zdjęcia" className="w-full border border-white/15 bg-black px-3 py-2 text-sm" />
        <textarea name="bio" defaultValue={profile.bio ?? ""} placeholder="Krótki opis" className="w-full border border-white/15 bg-black px-3 py-2 text-sm" />
        <input name="interests" defaultValue={profile.interests ?? ""} placeholder="Zainteresowania" className="w-full border border-white/15 bg-black px-3 py-2 text-sm" />
        <input name="musicPrefs" defaultValue={profile.musicPrefs ?? ""} placeholder="Preferencje muzyczne" className="w-full border border-white/15 bg-black px-3 py-2 text-sm" />
        <label className="flex items-center gap-2 text-sm">
          <input name="ageConfirmed" type="checkbox" defaultChecked={profile.ageConfirmed} />
          Mam ukończone 18 lat
        </label>
        <p className="text-xs text-galaxy-muted">
          E-mail: {profile.emailVerified ? "zweryfikowany" : "niezweryfikowany"} · Telefon:{" "}
          {profile.phoneVerified ? "zweryfikowany" : "niezweryfikowany"}
        </p>
        <button type="submit" className="border border-white/20 px-4 py-2 text-sm">
          Zapisz profil
        </button>
      </form>

      <div className="space-y-2 border border-white/10 p-5">
        <button
          type="button"
          className="text-sm text-lobby-red-soft"
          onClick={() => {
            void (async () => {
              const res = await fetch("/api/me/profile", {
                method: "PATCH",
                credentials: "include",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ action: "verify-email" }),
              });
              const data = await res.json();
              setMsg(data.previewUrl ? `Link testowy: ${data.previewUrl}` : "Wysłano link weryfikacyjny.");
            })();
          }}
        >
          Wyślij weryfikację e-mail
        </button>
        <div className="flex gap-2">
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Telefon" className="flex-1 border border-white/15 bg-black px-3 py-2 text-sm" />
          <button
            type="button"
            className="border border-white/20 px-3 py-2 text-sm"
            onClick={() => {
              void (async () => {
                const res = await fetch("/api/me/profile", {
                  method: "PATCH",
                  credentials: "include",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "verify-phone", phone }),
                });
                const data = await res.json();
                setMsg(data.previewCode ? `Kod testowy: ${data.previewCode}` : "Wysłano kod.");
              })();
            }}
          >
            Kod
          </button>
        </div>
        <div className="flex gap-2">
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Kod SMS" className="flex-1 border border-white/15 bg-black px-3 py-2 text-sm" />
          <button
            type="button"
            className="border border-white/20 px-3 py-2 text-sm"
            onClick={() => {
              void (async () => {
                const res = await fetch("/api/me/profile", {
                  method: "PATCH",
                  credentials: "include",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ action: "confirm-phone", code }),
                });
                const data = await res.json();
                setMsg(res.ok ? "Telefon potwierdzony." : (data.error ?? "Błędny kod."));
                if (res.ok) setProfile(data.profile);
              })();
            }}
          >
            Potwierdź
          </button>
        </div>
      </div>

      <div className="border border-white/10 p-5">
        <p className="text-xs tracking-[0.25em] text-lobby-red-soft uppercase">Płatności lobby</p>
        {payments.length === 0 ? (
          <p className="mt-2 text-sm text-galaxy-muted">Brak transakcji lobby.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-sm">
            {payments.map((payment) => (
              <li key={`${payment.lobbyId}-${payment.ticketCode ?? payment.status}`}>
                {payment.title} · {payment.amount ?? "—"} zł · {payment.status}
                {payment.ticketCode ? ` · bilet ${payment.ticketCode}` : ""}
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        className="text-sm text-rose-300"
        onClick={() => {
          if (!confirm("Usunąć konto i dane profilu?")) return;
          void (async () => {
            await fetch("/api/me/profile", { method: "DELETE", credentials: "include" });
            await logout();
          })();
        }}
      >
        Usuń konto i dane
      </button>
      {msg ? <p className="text-sm text-galaxy-muted">{msg}</p> : null}
    </div>
  );
}
