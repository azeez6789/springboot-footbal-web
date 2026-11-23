import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import allRoutes from "./routes";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import CRoutes from "./routes/commonroutes.jsx";


function AppContent() {
  const location = useLocation();

  return (
    <>
      <div
        aria-hidden="true"
        className="app-stadium-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="app-stadium-image absolute inset-0" />
        <div className="app-stadium-light absolute inset-0" />
      </div>

      <div key={location.pathname} className="app-page-content relative z-10 min-h-screen">
        <Routes>
          {allRoutes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;




