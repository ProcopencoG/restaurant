import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Cart from "../pages/cart/Cart";
import Checkout from "../pages/cart/Checkout";
import OrderConfirmation from "../pages/order/OrderConfirmation";
import OrderManagement from "../pages/order/OrderManagement";
import MenuManagement from "../pages/menu/MenuManagement";
import { ROLES, ROUTES } from "../utility/constants";
import MenuItemDetails from "../pages/menu/MenuItemDetails";
import RoleBasedRoutes from "./RoleBasedRoutes";

const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<Home />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.REGISTER} element={<Register />} />
      <Route
        path={ROUTES.CART}
        element={
          <RoleBasedRoutes>
            <Cart />
          </RoleBasedRoutes>
        }
      />
      <Route path={ROUTES.CHECKOUT} element={<Checkout />} />
      <Route path={ROUTES.MENU_DETAIL} element={<MenuItemDetails />} />
      <Route path={ROUTES.ORDER_CONFIRMATION} element={<OrderConfirmation />} />
      <Route
        path={ROUTES.ORDER_MANAGEMENT}
        element={
          <RoleBasedRoutes>
            <OrderManagement />
          </RoleBasedRoutes>
        }
      />
      <Route
        path={ROUTES.MENU_MANAGEMENT}
        element={
          <RoleBasedRoutes allowedRoles={[ROLES.ADMIN]}>
            <MenuManagement />
          </RoleBasedRoutes>
        }
      />
    </Routes>
  );
};

export default AppRouter;
