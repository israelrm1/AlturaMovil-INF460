import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
const choices = {
  lang: ["es", "en"],
  theme: ["sage", "ink", "sand"],
  font: ["system", "serif", "mono"],
  size: ["small", "medium", "normal", "large", "xl"],
};
type Pref = Record<keyof typeof choices, string>;
const defaults: Pref = {
  lang: "es",
  theme: "sage",
  font: "system",
  size: "normal",
};
function read(): Pref {
  try {
    const saved = JSON.parse(localStorage.getItem("altura.prefs") || "{}");
    const result = { ...defaults };
    for (const key of Object.keys(defaults) as (keyof Pref)[])
      if (choices[key].includes(saved[key])) result[key] = saved[key];
    return result;
  } catch {
    return defaults;
  }
}
const Context = createContext({
  pref: defaults,
  set: (_key: keyof Pref, _value: string) => {},
  t: (es: string, _en: string) => es,
});
export const useText = () => useContext(Context);
export function Preferences({ children }: { children: ReactNode }) {
  const [pref, update] = useState(read);
  useEffect(() => {
    const root = document.documentElement;
    Object.assign(root.dataset, pref);
    root.lang = pref.lang;
    try {
      localStorage.setItem("altura.prefs", JSON.stringify(pref));
    } catch {}
  }, [pref]);
  return (
    <Context.Provider
      value={{
        pref,
        set: (key, value) => update((old) => ({ ...old, [key]: value })),
        t: (es, en) => (pref.lang === "es" ? es : en),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function Settings() {
  const { pref, set, t } = useText();
  const labels = {
    lang: t("Idioma", "Language"),
    theme: t("Colores", "Colors"),
    font: t("Tipo de letra", "Typeface"),
    size: t("Tamaño de letra", "Text size"),
  };
  const names = {
    lang: ["Español", "English"],
    theme: [
      t("Salvia", "Sage"),
      t("Medianoche", "Midnight"),
      t("Arena", "Sand"),
    ],
    font: [t("Sistema", "System"), "Serif", t("Monoespaciada", "Monospace")],
    size: [
      t("Pequeño", "Small"),
      t("Medio", "Medium"),
      t("Normal", "Normal"),
      t("Grande", "Large"),
      t("Extragrande", "Extra large"),
    ],
  };
  return (
    <details className="settings">
      <summary>Aa · {t("Ajustes", "Settings")}</summary>
      <div className="controls">
        {(Object.keys(labels) as (keyof Pref)[]).map((key) => (
          <label key={key}>
            {labels[key]}
            <select
              value={pref[key]}
              onChange={(e) => set(key, e.target.value)}
            >
              {choices[key].map((v, i) => (
                <option key={v} value={v}>
                  {names[key][i]}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </details>
  );
}
