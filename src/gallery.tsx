import { useSearchParams, Link } from "react-router-dom";
import { phones, picture } from "./catalog";
import { useText } from "./preferences";
import { Heading } from "./shop";
export function Gallery() {
  const { t } = useText();
  const [query, setQuery] = useSearchParams();
  const phone =
    phones.find((p) => p.id === Number(query.get("modelo"))) || phones[0];
  return (
    <>
      <Heading
        title={t("Galería", "Gallery")}
        description={t(
          "Selecciona una foto para conocer el equipo.",
          "Select a photograph to see the phone’s specifications.",
        )}
      />
      <div className="panel split">
        <div className="studio">
          <img src={picture(phone)} alt={phone.name} />
        </div>
        <section>
          <small>{phone.brand}</small>
          <h2>{phone.name}</h2>
          <dl>
            <dt>{t("Pantalla", "Display")}</dt>
            <dd>{phone.screen}</dd>
            <dt>{t("Almacenamiento", "Storage")}</dt>
            <dd>{phone.storage} GB</dd>
            <dt>{t("Precio de muestra", "Sample price")}</dt>
            <dd>Bs {phone.price}</dd>
          </dl>
          <Link className="button" to={"/cotizar?modelo=" + phone.id}>
            {t("Cotizar este modelo", "Request a quote")} →
          </Link>
        </section>
      </div>
      <div className="thumbs">
        {phones.map((p) => (
          <button
            key={p.id}
            aria-pressed={p.id === phone.id}
            onClick={() => setQuery({ modelo: String(p.id) })}
          >
            <img src={picture(p)} alt="" />
            {p.name}
          </button>
        ))}
      </div>
    </>
  );
}
