import { useState, FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import { phones, picture } from "./catalog";
import { useText } from "./preferences";
import { Heading } from "./shop";
interface Quote {
  id: string;
  name: string;
  phone: number;
  quantity: number;
}
function loadQuotes(): Quote[] {
  try {
    const data: unknown = JSON.parse(
      localStorage.getItem("altura.quotes") || "[]",
    );
    return Array.isArray(data)
      ? data.filter(
          (q) =>
            q &&
            typeof q.id === "string" &&
            typeof q.name === "string" &&
            phones.some((p) => p.id === q.phone) &&
            Number.isInteger(q.quantity) &&
            q.quantity > 0 &&
            q.quantity <= 10,
        )
      : [];
  } catch {
    return [];
  }
}
export function Quotes() {
  const { t } = useText();
  const [params] = useSearchParams();
  const [phone, setPhone] = useState(
    phones.find((p) => p.id === Number(params.get("modelo")))?.id ||
      phones[0].id,
  );
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [quotes, setQuotes] = useState(loadQuotes);
  const [status, setStatus] = useState("");
  function save(next: Quote[]) {
    try {
      localStorage.setItem("altura.quotes", JSON.stringify(next));
      setQuotes(next);
      return true;
    } catch {
      setStatus("error");
      return false;
    }
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    if (name.trim().length < 2) {
      setStatus("name");
      return;
    }
    if (
      save([
        {
          id: crypto.randomUUID(),
          name: name.trim(),
          phone,
          quantity: Number(quantity),
        },
        ...loadQuotes(),
      ])
    ) {
      setName("");
      setStatus("saved");
    }
  }
  const messages: Record<string, string> = {
    name: t(
      "Escribe al menos dos caracteres en el nombre.",
      "Enter at least two characters for the name.",
    ),
    saved: t("Cotización guardada.", "Quote saved."),
    error: t(
      "No se pudo guardar el cambio en este navegador.",
      "This browser could not save the change.",
    ),
    removed: t("Cotización eliminada.", "Quote deleted."),
  };
  return (
    <>
      <Heading
        title={t("Cotizaciones", "Quotes")}
        description={t(
          "Calcula el importe y guarda tu selección en este navegador.",
          "Calculate the total and save your selection in this browser.",
        )}
      />
      <div className="split aligned">
        <form className="panel" onSubmit={submit}>
          <h2>{t("Nueva cotización", "New quote")}</h2>
          <label>
            {t("Nombre", "Name")}
            <input
              required
              minLength={2}
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            {t("Modelo", "Model")}
            <select
              value={phone}
              onChange={(e) => setPhone(Number(e.target.value))}
            >
              {phones.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} · Bs {p.price}
                </option>
              ))}
            </select>
          </label>
          <label>
            {t("Cantidad", "Quantity")}
            <input
              type="number"
              required
              min="1"
              max="10"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </label>
          <p>
            {t("Total estimado", "Estimated total")}{" "}
            <strong>
              Bs{" "}
              {(phones.find((p) => p.id === phone)?.price || 0) *
                Number(quantity)}
            </strong>
          </p>
          <button className="button">
            {t("Guardar cotización", "Save quote")}
          </button>
          <p role="status">{messages[status]}</p>
        </form>
        <section>
          <h2>{t("Mis cotizaciones", "My quotes")}</h2>
          {!quotes.length && (
            <p>
              {t(
                "Aquí aparecerán las cotizaciones que guardes.",
                "Your saved quotes will appear here.",
              )}
            </p>
          )}
          {quotes.map((q) => {
            const p = phones.find((p) => p.id === q.phone)!;
            return (
              <article className="quote" key={q.id}>
                <img src={picture(p)} alt={p.name} />
                <div>
                  <strong>{p.name}</strong>
                  <p>
                    {q.name} · {q.quantity} × Bs {p.price}
                  </p>
                  <b>Bs {q.quantity * p.price}</b>
                </div>
                <button
                  aria-label={
                    t("Eliminar cotización de ", "Delete quote for ") + q.name
                  }
                  onClick={() => {
                    if (save(loadQuotes().filter((item) => item.id !== q.id)))
                      setStatus("removed");
                  }}
                >
                  ×
                </button>
              </article>
            );
          })}
        </section>
      </div>
    </>
  );
}
