import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Layout from "../../layout/Layout";

const Home = lazy(() => import("../../page/home/Home"));
const Eventos = lazy(() => import("../../page/eventos/Eventos"));
const Multimedia = lazy(() => import("../../page/multimedia/Multimedia"));
const Nosotros = lazy(() => import("../../page/nosotros/Nosotros"));

const publicConfigPath = [
  { path: "/home", element: <Home />, exact: true },
  { path: "/eventos", element: <Eventos />, exact: true },
  { path: "/multimedia", element: <Multimedia />, exact: true },
  { path: "/nosotros", element: <Nosotros />, exact: true },
];

const PublicRouter = () => {
  return (
    <Suspense fallback={ <h2>Cargando...</h2> } >
      <Routes>
        <Route element={<Layout />}>
          {publicConfigPath.map((route, Index) => (
            <Route path={route.path} element={route.element} key={Index} />
          ))}
        </Route>
      </Routes>
    </Suspense>
  );
};

export default PublicRouter;
