// DEMO STATE ONLY — edits live in browser memory for this session and reset on reload. Not saved, not secured.
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  clients as seedClients,
  organizationBranding,
  type Branding,
  type Client,
} from "@/lib/demo-data";

type Org = Branding & { configured: boolean };
interface Store {
  org: Org;
  setOrg: (o: Org) => void;
  clients: Client[];
  saveClient: (c: Client) => void;
  getClient: (id: string | undefined) => Client | undefined;
}
const Ctx = createContext<Store | null>(null);

export function BrandingProvider({ children }: { children: ReactNode }) {
  const [org, setOrg] = useState<Org>(organizationBranding);
  const [clients, setClients] = useState<Client[]>(seedClients);
  const value = useMemo<Store>(
    () => ({
      org,
      setOrg,
      clients,
      saveClient: (c) =>
        setClients((list) =>
          list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? c : x)) : [...list, c],
        ),
      getClient: (id) => (id ? clients.find((c) => c.id === id) : undefined),
    }),
    [org, clients],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBranding() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useBranding must be used inside BrandingProvider");
  return v;
}
