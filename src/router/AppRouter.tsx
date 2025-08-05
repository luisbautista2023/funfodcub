import { Navigate, Route, Routes } from "react-router"
import PublicRouter from "./publicRouter/PublicRouter"

const AppRouter = () => {
  return (
      <Routes>
      <Route path="/*" element={<PublicRouter />} />
      <Route path="/" element={<Navigate to={"/home"} />} />
    </Routes>
  )
}

export default AppRouter;
