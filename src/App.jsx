import React, { useContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { ToastContainer } from 'react-toastify';
import { MyShopStoreContext } from "./context/MyContext";
import { useNavigate } from "react-router";

const App = () => {

  let { currentUser } = useContext(MyShopStoreContext)
  let navigate = useNavigate()

  useEffect(() => {
    if (!currentUser.email) {
      navigate('/login')
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[var(--paper)]">

      <Navbar />

      <div className="pt-16">
        <AppRoutes />

        <ToastContainer
          position="top-center"
          autoClose={1800}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>

    </div>
  );
};

export default App;
