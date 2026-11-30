"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  initialTasks,
  mockAssets,
  type Asset,
  type Task,
} from "@/lib/next-of-kin-data";

type VaultContextValue = {
  assets: Asset[];
  tasks: Task[];
  valuesHidden: boolean;
  addAsset: (asset: Asset) => void;
  toggleTask: (id: string) => void;
  setValuesHidden: (hidden: boolean) => void;
  resetPrototype: () => void;
};

const VaultContext = createContext<VaultContextValue | null>(null);
const storageKey = "next-of-kin-prototype";

export function VaultStateProvider({ children }: { children: React.ReactNode }) {
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [valuesHidden, setValuesHidden] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<{
          assets: Asset[];
          tasks: Task[];
          valuesHidden: boolean;
        }>;
        if (parsed.assets?.length) setAssets(parsed.assets);
        if (parsed.tasks?.length) setTasks(parsed.tasks);
        if (typeof parsed.valuesHidden === "boolean") {
          setValuesHidden(parsed.valuesHidden);
        }
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    } finally {
      setReady(true);
    }
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({ assets, tasks, valuesHidden }),
    );
  }, [assets, ready, tasks, valuesHidden]);

  const value = useMemo<VaultContextValue>(
    () => ({
      assets,
      tasks,
      valuesHidden,
      addAsset: (asset) =>
        setAssets((current) => [asset, ...current.filter((item) => item.id !== asset.id)]),
      toggleTask: (id) =>
        setTasks((current) =>
          current.map((task) =>
            task.id === id
              ? {
                  ...task,
                  status: task.status === "Open" ? "Completed" : "Open",
                }
              : task,
          ),
        ),
      setValuesHidden,
      resetPrototype: () => {
        setAssets(mockAssets);
        setTasks(initialTasks);
        setValuesHidden(false);
        window.localStorage.removeItem(storageKey);
      },
    }),
    [assets, tasks, valuesHidden],
  );

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>;
}

export function useVault() {
  const value = useContext(VaultContext);
  if (!value) throw new Error("useVault must be used inside VaultStateProvider");
  return value;
}
