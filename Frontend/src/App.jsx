
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createContext, useEffect, useState } from "react";

// Common
import Home from "./modules/common/Home";
import Login from "./modules/common/Login";
import Register from "./modules/common/Register";
import ForgotPassword from "./modules/common/ForgotPassword";

// Admin
import AdminHome from "./modules/admin/AdminHome";
import AllUsers from "./modules/admin/AllUsers";
import AdminAllBookings from "./modules/admin/AllBookings";
import AdminAllProperty from "./modules/admin/AllProperty";

// Owner
import OwnerHome from "./modules/user/owner/OwnerHome";
import AddProperty from "./modules/user/owner/AddProperty";
import OwnerAllBookings from "./modules/user/owner/AllBookings";
import OwnerAllProperties from "./modules/user/owner/AllProperties";

// Renter
import RenterHome from "./modules/user/renter/RenterHome";
import RenterAllProperty from "./modules/user/renter/AllProperties";

// Shared
import AllPropertiesCards from "./modules/user/AllPropertiesCards";

export const UserContext = createContext();

function App() {
  const [userData, setUserData] = useState(null);
  const [userLoggedIn, setUserLoggedIn] = useState(false);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUserData(parsedUser);
        setUserLoggedIn(true);
      } catch (error) {
        console.error("Error parsing user data:", error);
      }
    }
  }, []);

  return (
    <UserContext.Provider
      value={{
        userData,
        setUserData,
        userLoggedIn,
        setUserLoggedIn,
      }}
    >
      <BrowserRouter>
        <Routes>
          {/* Common */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgotpassword" element={<ForgotPassword />} />

          {/* Admin */}
          <Route path="/adminhome" element={<AdminHome />} />
          <Route path="/getallusers" element={<AllUsers />} />

          {/* Owner */}
          <Route path="/ownerhome" element={<OwnerHome />} />
          <Route path="/postproperty" element={<AddProperty />} />

          {/* Renter */}
          <Route path="/renterhome" element={<RenterHome />} />

          {/* Shared */}
          <Route path="/getAllProperties" element={<AllPropertiesCards />} />

          {/* Existing routes */}
          <Route path="/getallbookings" element={<AdminAllBookings />} />
          <Route path="/getallproperties" element={<AdminAllProperty />} />
        </Routes>
      </BrowserRouter>
    </UserContext.Provider>
  );
}

export default App;
