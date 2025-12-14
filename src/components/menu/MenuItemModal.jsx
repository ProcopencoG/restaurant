import { CATEGORY, SPECIAL_TAG } from "../../utility/constants";
import { toast } from "react-toastify";

function MenuItemModal({
  OnClose,
  isSubmiting,
  formData,
  onSubmit,
  onChange,
  isEditing,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = [];
    if (!formData.name.toString()?.trim()) {
      errors.push("Name is required");
    }
    if (!formData.category?.toString()?.trim()) {
      errors.push("category is req");
    }
    if (
      !formData.price ||
      parseFloat(formData.price <= 0 || formData.price > 100)
    ) {
      errors.push("price is req and must be between 1 - 100 USD");
    }

    if (errors.length > 0) {
      toast.error(
        <div>
          <strong>Errors encouted:</strong>
          <ul className="mb-o mt-1 ps-3">
            {errors.map((error, index) => (
              <li key={index}>{error}</li>
            ))}
          </ul>
        </div>
      );
    } else {
      onSubmit(formData);
    }
  };

  return (
    <>
      <>
        {/* Bootstrap Modal Backdrop */}
        <div className="modal-backdrop fade show" />

        {/* Bootstrap Modal */}
        <div
          className="modal fade show"
          style={{ display: "block" }}
          tabIndex="-1"
          role="dialog"
        >
          <div className={`modal-dialog modal-lg`} role="document">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {isEditing ? "Edit Menu Item" : "Add New Menu Item"}
                </h5>
                <button
                  onClick={OnClose}
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                />
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Name *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="name"
                          value={formData.name || ""}
                          onChange={onChange}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Category *</label>
                        <select
                          className="form-select"
                          name="category"
                          value={formData.category || ""}
                          onChange={onChange}
                        >
                          <option disabled value="">
                            Select Category
                          </option>
                          {CATEGORY.map((category) => (
                            <option value={category} key={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      name="description"
                      rows="3"
                      value={formData.description || ""}
                      onChange={onChange}
                    />
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Price * ($)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="price"
                          step="0.01"
                          min="0.01"
                          value={formData.price || ""}
                          onChange={onChange}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Special Tag</label>
                        <select
                          className="form-select"
                          name="specialTag"
                          value={formData.specialTag || ""}
                          onChange={onChange}
                        >
                          {SPECIAL_TAG.map((specialTag) => (
                            <option value={specialTag} key={specialTag}>
                              {specialTag}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Image</label>
                    <input
                      type="file"
                      className="form-control"
                      name="image"
                      onChange={onChange}
                      accept="image/*"
                    />
                    <div className="form-text">
                      Upload an image for the menu item
                    </div>
                  </div>

                  <div className="d-flex justify-content-end gap-2">
                    <button
                      type="button"
                      onClick={OnClose}
                      className="btn btn-secondary"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className={`btn ${
                        isEditing ? "btn-success" : "btn-primary"
                      }`}
                      disabled={isSubmiting}
                    >
                      {isSubmiting ? (
                        <span className="spinner-border spinner-border-sm me-2" />
                      ) : (
                        <>
                          {isEditing ? "Update Menu Item" : "Create Menu Item"}
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
}

export default MenuItemModal;
