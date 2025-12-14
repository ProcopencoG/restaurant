import { toast } from "react-toastify";
import OrderTable from "../../components/orders/OrderTable";
import {
  useGetOrdersQuery,
  useUpdateOrderMutation,
} from "../../store/api/ordersApi";
import { useState } from "react";
import { useSelector } from "react-redux";
import { ORDER_STATUS_OPTIONS, ROLES } from "../../utility/constants";
import OrderDetailsModal from "../../components/orders/OrderDetailsModal";

function OrderManagement() {
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user?.role === ROLES.ADMIN;
  let userId = "";
  if (!isAdmin && user) {
    userId = user.id;
  }

  const {
    data: orders = [],
    isLoading,
    error,
    refetch,
  } = useGetOrdersQuery(userId, { refetchOnMountOrArgChange: true });

  const [updateOrder] = useUpdateOrderMutation();

  const [updateData, setUpdateData] = useState({ orderStatus: "" });

  const [showModal, setShowModal] = useState(false);
  const [isSubmiting, setSubmiting] = useState(false);
  const [selectedOrder, setSelectOrder] = useState(null);

  const [statusFilter, setStatusFilter] = useState("");
  const [searchFilter, setSearchFilter] = useState("");

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmiting(true);
    try {
      if (!isAdmin || !selectedOrder) {
        toast.error("You do not have permission to update orders.");
        setSubmiting(false);
        return;
      }

      let result;
      result = await updateOrder({
        id: selectedOrder.id,
        orderData: {
          orderStatus: updateData.orderStatus,
          id: selectedOrder.id,
        },
      });

      if (result.isSuccess !== false) {
        toast.success(`Order #${selectedOrder.id} updated successfully!`);
        refetch();
      } else {
        toast.error(errorMessages[0]);
      }
      setShowModal(false);
    } catch (error) {
      toast.error(error);
    } finally {
      setSubmiting(false);
    }
  };

  const handleEditOrder = (order) => {
    setShowModal(true);
    setSelectOrder(order);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectOrder(null);
  };

  const filteredOrders = orders.filter((order) => {
    const statusMatch = statusFilter
      ? order.orderStatus === statusFilter
      : true;

    const searchMatch = searchFilter
      ? order.pickupName.toLowerCase().includes(searchFilter.toLowerCase()) ||
        order.pickupEmail.toLowerCase().includes(searchFilter.toLowerCase()) ||
        order.pickupPhone.toLowerCase().includes(searchFilter.toLowerCase())
      : true;

    return statusMatch && searchMatch;
  });

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Order Management</h2>
              <p className="text-muted mb-0">Manage your restaurant's orders</p>
            </div>
            <div className="d-flex align-items-center gap-3">
              <div>
                <label className="form-label small fw-semibold text-uppercase text-muted mb-1">
                  Search Customer
                </label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name, email, or phone..."
                  style={{ minWidth: "350px" }}
                  value={searchFilter}
                  onChange={(e) => setSearchFilter(e.target.value)}
                />
              </div>
              <div>
                <label className="form-label small fw-semibold text-uppercase text-muted mb-1">
                  Filter by Status
                </label>
                <select
                  className="form-select"
                  style={{ minWidth: "200px" }}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="">All Orders</option>
                  {ORDER_STATUS_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <OrderTable
                orders={filteredOrders}
                isLoading={isLoading}
                error={error}
                onEdit={handleEditOrder}
              />
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <OrderDetailsModal
          order={selectedOrder}
          isAdmin={isAdmin}
          updateData={updateData}
          onUpdateDataChange={setUpdateData}
          onSubmit={handleFormSubmit}
          OnClose={handleCloseModal}
          isSubmiting={isSubmiting}
        />
      )}
    </div>
  );
}

export default OrderManagement;
