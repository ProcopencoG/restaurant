import AppRouter from "./routes/AppRouter";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { ToastContainer, Slide } from "react-toastify";
function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-body">
      <Header />
      <AppRouter />
      <Footer />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Slide}
      />
    </div>
  );
}

export default App;
