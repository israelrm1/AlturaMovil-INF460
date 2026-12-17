import { useState } from "react";
import { Link } from "react-router-dom";
import { phones, picture, Phone } from "./catalog";
import { useText } from "./preferences";
export function Heading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="pagehead">
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}
export function PhoneCard({ phone }: { phone: Phone }) {
  const { t } = useText();
  return (
    <article className="card">
      <Link
        className="photo"
        to={"/galeria?modelo=" + phone.id}
        aria-label={t("Ver fotos de ", "See photos of ") + phone.name}
      >
        <img src={picture(phone)} alt={phone.name} />
      </Link>
      <div className="cardbody">
        <small>{phone.brand}</small>
        <h3>{phone.name}</h3>
        <p>
          {phone.screen} · {phone.storage} GB
        </p>
        <div className="row">
          <strong>Bs {phone.price}</strong>
          <Link to={"/cotizar?modelo=" + phone.id}>
            {t("Cotizar", "Get quote")} ↗
          </Link>
        </div>
      </div>
    </article>
  );
}
export function Home() {
  const { t } = useText();
  return (
    <>
      <section className="hero">
        <div>
          <span className="kicker">POTOSÍ · BOLIVIA</span>
          <h1>
            {t("Tu próximo celular.", "Your next phone.")}{" "}
            <em>{t("A tu altura.", "On your terms.")}</em>
          </h1>
          <p>
            {t(
              "Compara pantallas, memoria y precios antes de elegir tu equipo.",
              "Compare displays, storage and prices before choosing your phone.",
            )}
          </p>
          <Link className="button" to="/catalogo">
            {t("Explorar catálogo", "Explore catalog")} <b>→</b>
          </Link>
        </div>
        <img
          src="./img/portada.jpg"
          alt={t(
            "Fotografía de un teléfono inteligente",
            "Smartphone photograph",
          )}
        />
      </section>
      <div className="sectiontitle">
        <h2>{t("Equipos destacados", "Featured phones")}</h2>
        <Link to="/catalogo">{t("Ver todos", "View all")} ↗</Link>
      </div>
      <div className="grid">
        {phones.slice(0, 3).map((p) => (
          <PhoneCard key={p.id} phone={p} />
        ))}
      </div>
    </>
  );
}
export function Catalog() {
  const { t } = useText();
  const [brand, setBrand] = useState("");
  return (
    <>
      <Heading
        title={t("Catálogo", "Catalog")}
        description={t(
          "Elige una marca y compara las configuraciones disponibles. Precios de muestra en bolivianos.",
          "Pick a brand and compare available configurations. Sample prices in bolivianos.",
        )}
      />
      <div className="filters">
        {["", ...new Set(phones.map((p) => p.brand))].map((b) => (
          <button
            key={b}
            aria-pressed={brand === b}
            onClick={() => setBrand(b)}
          >
            {b || t("Todos", "All")}
          </button>
        ))}
      </div>
      <div className="grid">
        {phones
          .filter((p) => !brand || p.brand === brand)
          .map((p) => (
            <PhoneCard key={p.id} phone={p} />
          ))}
      </div>
    </>
  );
}
