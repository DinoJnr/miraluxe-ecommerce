import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./Components/Screen/ProtectedRoute";

import Miraluxeadminlogin from "./Components/Screen/Miraluxeadminlogin";
import Miraluxeforgotpassword from "./Components/Screen/Miraluxeforgotpassword";
// import Miraluxeadminregister from "./Components/Screen/Miraluxeadminregister";
import MiraluxeAdminDashboard from "./Components/Screen/MiraluxeAdminDashboard";
import MiraluxeAddProduct from "./Components/Screen/MiraluxeAddProduct";
import MiraluxeAllProducts from "./Components/Screen/MiraluxeAllProducts";
import MiraluxeEditProduct from "./Components/Screen/MiraluxeEditProduct";
import MiraluxeAdminOrders from "./Components/Screen/MiraluxeAdminOrders";
import MiraluxePendingOrders from "./Components/Screen/MiraluxePendingOrders";
import MiraluxeSortingOrders from "./Components/Screen/MiraluxeSortingOrders";
import MiraluxeOrderProcessing from "./Components/Screen/MiraluxeOrderProcessing";
import MiraluxeDeliveredOrders from "./Components/Screen/MiraluxeDeliveredOrders";
import MiraluxeReceivedArchive from "./Components/Screen/MiraluxeReceivedArchive";
import PendingInquiries from "./Components/Screen/PendingInquries";
import SortedInquiries from "./Components/Screen/SortedInquiries";
import MiraluxeUserProfile from "./Components/Screen/MiraluxeUserProfile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/miraluxe/admin/login" element={<Miraluxeadminlogin />} />
        {/* <Route path="/miraluxe/admin/register" element={<Miraluxeadminregister />} /> */}
        <Route
          path="/miraluxe/admin/forgotpassword"
          element={<Miraluxeforgotpassword />}
        />

        <Route
          path="/miraluxe/admin/dashboard"
          element={
            <ProtectedRoute>
              <MiraluxeAdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/addproduct"
          element={
            <ProtectedRoute>
              <MiraluxeAddProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/allproducts"
          element={
            <ProtectedRoute>
              <MiraluxeAllProducts />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/editproducts/:id"
          element={
            <ProtectedRoute>
              <MiraluxeEditProduct />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/allorders"
          element={
            <ProtectedRoute>
              <MiraluxeAdminOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/pendingorders"
          element={
            <ProtectedRoute>
              <MiraluxePendingOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/ordersorting"
          element={
            <ProtectedRoute>
              <MiraluxeSortingOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/orderprocessing"
          element={
            <ProtectedRoute>
              <MiraluxeOrderProcessing />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/orderdelivery"
          element={
            <ProtectedRoute>
              <MiraluxeDeliveredOrders />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/orderpicked"
          element={
            <ProtectedRoute>
              <MiraluxeReceivedArchive />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/pendinginquiry"
          element={
            <ProtectedRoute>
              <PendingInquiries />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/sortedinquiry"
          element={
            <ProtectedRoute>
              <SortedInquiries />
            </ProtectedRoute>
          }
        />

        <Route
          path="/miraluxe/admin/profile"
          element={
            <ProtectedRoute>
              <MiraluxeUserProfile></MiraluxeUserProfile>
            </ProtectedRoute>
          }
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
