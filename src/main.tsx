import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  NavLink,
  Link,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { Preferences, Settings, useText } from "./preferences";
import { Home, Catalog, Heading } from "./shop";
import { Gallery } from "./gallery";
import { Quotes } from "./quotes";
import { Reference } from "./reference";
import "./style.css";
const routes = [
  ["/", "Inicio", "Home"],
  ["/catalogo", "Catálogo", "Catalog"],
  ["/galeria", "Galería", "Gallery"],
  ["/cotizar", "Cotizaciones", "Quotes"],
  ["/mercado", "Mercado", "Market"],
  ["/ubicacion", "Ubicación", "Location"],
];
function Brand() {
  return (
    <Link className="brand" to="/">
      <span aria-hidden="true" className="mark">
        Λ
      </span>{" "}
      Altura <i>Móvil</i>
    </Link>
  );
}
function Header() {
  const { t } = useText();
  return (
    <header className="header">
      <div className="mast">
        <Brand />
        <Settings />
      </div>
      <nav aria-label={t("Menú principal", "Main menu")}>
        {routes.map(([path, es, en]) => (
          <NavLink end key={path} to={path}>
            {t(es, en)}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
function LocationPage() {
  const { t } = useText();
  return (
    <>
      <Heading
        title={t("Encuéntranos en Potosí", "Find us in Potosí")}
        description={t(
          "La tienda académica toma como referencia la plaza 10 de Noviembre, en el centro de la ciudad.",
          "Our academic store uses Plaza 10 de Noviembre, in the city center, as its reference location.",
        )}
      />
      <div className="panel split">
        <iframe
          title={t("Mapa de ubicación en Potosí", "Location map in Potosí")}
          src="https://www.openstreetmap.org/export/embed.html?bbox=-65.757%2C-19.591%2C-65.750%2C-19.586&layer=mapnik&marker=-19.5886%2C-65.7531"
        />
        <section>
          <small>POTOSÍ · BOLIVIA</small>
          <h2>Plaza 10 de Noviembre</h2>
          <p>
            {t(
              "Zona central · Punto de referencia del proyecto ficticio.",
              "Central district · Reference point for this fictional project.",
            )}
          </p>
          <a
            className="button"
            href="https://www.openstreetmap.org/?mlat=-19.5886&mlon=-65.7531#map=18/-19.5886/-65.7531"
            target="_blank"
            rel="noreferrer"
          >
            {t("Abrir mapa", "Open map")} ↗
          </a>
        </section>
      </div>
    </>
  );
}
function Footer() {
  const { t } = useText();
  return (
    <footer>
      <Brand />
      <span>
        {t(
          "Proyecto académico INF460 · UATF",
          "INF460 academic project · UATF",
        )}
      </span>
    </footer>
  );
}
function App() {
  const { t } = useText();
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const route = routes.find((r) => r[0] === pathname);
  useEffect(() => {
    document.title =
      (route ? t(route[1], route[2]) : "404") + " · Altura Móvil";
  }, [route, t]);
  return (
    <>
      <a
        className="skip"
        href="#contenido"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("contenido")?.focus();
        }}
      >
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <Header />
      <main id="contenido" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="/cotizar" element={<Quotes />} />
          <Route path="/mercado" element={<Reference />} />
          <Route path="/ubicacion" element={<LocationPage />} />
          <Route
            path="*"
            element={
              <>
                <h1>{t("Página no encontrada", "Page not found")}</h1>
                <Link to="/">{t("Volver al inicio", "Return home")}</Link>
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Preferences>
      <HashRouter>
        <App />
      </HashRouter>
    </Preferences>
  </React.StrictMode>,
);
