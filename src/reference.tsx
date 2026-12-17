import { useEffect, useState } from "react";
import snapshot from "./reference.json";
import { Heading } from "./shop";
import { useText } from "./preferences";
type Product = (typeof snapshot)[number];
export const endpoint =
  "https://dummyjson.com/products/category/smartphones?limit=12&select=title,brand,price";
export function Reference() {
  const { t } = useText();
  const [items, setItems] = useState<Product[]>(snapshot);
  const [state, setState] = useState("loading");
  const [attempt, retry] = useState(0);
  useEffect(() => {
    let active = true;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    async function refresh() {
      setState("loading");
      try {
        const response = await fetch(endpoint, { signal: controller.signal });
        if (!response.ok) throw Error();
        const data = await response.json();
        if (
          !Array.isArray(data.products) ||
          !data.products.length ||
          !data.products.every(
            (p: Product) =>
              p &&
              typeof p.title === "string" &&
              typeof p.brand === "string" &&
              typeof p.price === "number",
          )
        )
          throw Error();
        if (active) {
          setItems(data.products);
          setState("live");
        }
      } catch {
        if (active) {
          setItems(snapshot);
          setState("offline");
        }
      } finally {
        clearTimeout(timer);
      }
    }
    refresh();
    return () => {
      active = false;
      clearTimeout(timer);
      controller.abort();
    };
  }, [attempt]);
  return (
    <>
      <Heading
        title={t("Mercado móvil", "Mobile market")}
        description={t(
          "Consulta los precios de referencia del catálogo de prueba DummyJSON en dólares.",
          "Browse reference prices in US dollars from the DummyJSON sample catalog.",
        )}
      />
      <div className="toolbar">
        <span role="status">
          {state === "live"
            ? t("Datos recibidos de la API", "Data received from the API")
            : state === "loading"
              ? t("Consultando la API…", "Contacting the API…")
              : t(
                  "Sin conexión con la API. Se muestra la copia de referencia.",
                  "API unavailable. Showing the saved reference data.",
                )}
        </span>
        <button
          disabled={state === "loading"}
          onClick={() => retry((n) => n + 1)}
        >
          {t("Actualizar", "Refresh")} ↻
        </button>
      </div>
      <div className="tablewrap">
        <table>
          <thead>
            <tr>
              <th>{t("Equipo", "Phone")}</th>
              <th>{t("Marca", "Brand")}</th>
              <th>USD</th>
            </tr>
          </thead>
          <tbody>
            {items.map((p) => (
              <tr key={p.title}>
                <td>{p.title}</td>
                <td>{p.brand}</td>
                <td>{p.price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        <a href={endpoint} target="_blank" rel="noreferrer">
          {t("Consultar fuente", "View source")} ↗
        </a>
      </p>
    </>
  );
}
