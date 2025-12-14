import { toast } from "react-toastify";
import Swal from "sweetalert2";
import MenuItemModal from "../../components/menu/MenuItemModal";
import MenuTable from "../../components/menu/MenuTable";
import {
  useGetMenuItemsQuery,
  useCreateMenuItemMutation,
  useDeleteMenuItemMutation,
  useUpdateMenuItemMutation,
} from "../../store/api/menuItemsApi";
import { useState } from "react";
function MenuManagement() {
  const {
    data: menuItems = [],
    isLoading,
    error,
    refetch,
  } = useGetMenuItemsQuery();

  const [createMenuItem] = useCreateMenuItemMutation();
  const [deleteMenuItem] = useDeleteMenuItemMutation();
  const [updateMenuItem] = useUpdateMenuItemMutation();

  const [showModal, setShowModal] = useState(false);
  const [isSubmiting, setSubmiting] = useState(false);
  const [selectedMenuItem, setSelectMenuItem] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    specialTag: "",
    category: "",
    price: "",
    image: null,
  });

  const resetFormData = () => {
    setFormData({
      name: "",
      description: "",
      specialTag: "",
      category: "",
      price: "",
      image: null,
    });
  };

  const handleAddMenuItem = async () => {
    resetFormData();
    setSelectMenuItem(null);
    setShowModal(true);
  };

  const handleDeleteMenuItem = async (item) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "",
      icon: "warning",
      theme: "dark",
      showCancelButton: true,
      confirmButtonColor: "#388555",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await deleteMenuItem(item.id);
      Swal.fire({
        title: "Deleted!",
        theme: "dark",
        text: "",
        icon: "success",
        confirmButtonColor: "#388555",
      });
    }
  };

  const handleEditMenuItem = async (item) => {
    setSelectMenuItem(item);
    setFormData({
      name: item.name || "",
      description: item.description || "",
      specialTag: item.specialTag || "",
      category: item.category || "",
      price: item.price || "",
      image: null,
    });
    setShowModal(true);
  };
  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleFormSubmit = async (formData) => {
    setSubmiting(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append("Name", formData.name);
      formDataToSend.append("Category", formData.category);
      formDataToSend.append("Description", formData.description);
      formDataToSend.append("Price", formData.price);
      formDataToSend.append("SpecialTag", formData.specialTag);
      if (formData.image) {
        formDataToSend.append("File", formData.image);
      }

      let result;
      if (selectedMenuItem) {
        formDataToSend.append("Id", selectedMenuItem.id);

        result = await updateMenuItem({
          id: selectedMenuItem.id,
          formData: formDataToSend,
        });
      } else {
        result = await createMenuItem(formDataToSend);
      }

      if (result.isSuccess !== false) {
        toast.success(
          `Menu item ${selectedMenuItem ? "updated" : "created"} successfully!`
        );
        refetch();
      } else {
        toast.error(errorMessages[0]);
      }
      setShowModal(false);
      resetFormData();
    } catch (error) {
      toast.error(error);
    } finally {
      setSubmiting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setFormData((prev) => ({ ...prev, [name]: files[0] }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: [value] }));
    }
  };

  return (
    <div className="container-fluid p-4">
      <div className="row mb-4">
        <div className="col">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h2>Menu Item Management</h2>
              <p className="text-muted mb-0">
                Manage your restaurant's menu items
              </p>
            </div>
            <button className="btn btn-primary" onClick={handleAddMenuItem}>
              <i className="bi bi-plus-circle me-2"></i>
              Add Menu Item
            </button>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col">
          <div className="card">
            <div className="card-body">
              <MenuTable
                menuItems={menuItems}
                isLoading={isLoading}
                error={error}
                onDelete={handleDeleteMenuItem}
                onEdit={handleEditMenuItem}
              />
            </div>
          </div>
        </div>
      </div>
      {showModal && (
        <MenuItemModal
          formData={formData}
          onSubmit={handleFormSubmit}
          OnClose={handleCloseModal}
          isSubmiting={isSubmiting}
          onChange={handleInputChange}
          isEditing={!!selectedMenuItem}
        />
      )}
    </div>
  );
}

export default MenuManagement;
