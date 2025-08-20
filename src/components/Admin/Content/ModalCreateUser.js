import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { FcPlus } from "react-icons/fc";
import { toast } from "react-toastify";
import { postCreateNewUser, putUpdateUser } from "../../../service/apiService";
import _ from "lodash";

const ModalCreateUser = (props) => {
  // Lấy các props từ component cha
  const { show, setShow, userActive, mode } = props;

  // State form
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("USER");
  const [image, setImage] = useState("");
  const [previewImage, setPreviewImage] = useState("");

  // Function đóng modal và reset form
  const handleClose = () => {
    setShow(false);
    setEmail("");
    setPassword("");
    setUsername("");
    setRole("USER");
    setImage("");
    setPreviewImage("");
  };

  // Khi modal mở hoặc userActive thay đổi
  useEffect(() => {
    if (show) {
      if (userActive && userActive.id) {
        // Nếu đang update user
        setEmail(userActive.email || "");
        setPassword(""); // không hiển thị password cũ
        setUsername(userActive.username || "");
        setRole(userActive.role || "USER");
        if (userActive.image) {
          setPreviewImage(`data:image/jpeg;base64,${userActive.image}`);
        } else {
          setPreviewImage("");
        }
      } else {
        // Reset khi add user mới
        setEmail("");
        setPassword("");
        setUsername("");
        setRole("USER");
        setImage("");
        setPreviewImage("");
      }
    }
  }, [show, userActive]);

  // Xử lý upload image và tạo preview
  const handleUploadImage = (event) => {
    if (event.target && event.target.files && event.target.files[0]) {
      setPreviewImage(URL.createObjectURL(event.target.files[0]));
      setImage(event.target.files[0]);
    }
  };
  const validateEmail = (email) => {
    // Regex kiểm tra email cơ bản
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  // Function update user
  const handleUpdateUser = async () => {
    // Gom dữ liệu hiện tại
    const currentData = { username, role };
    const originalData = {
      username: userActive.username,
      role: userActive.role,
    };

    // Nếu dữ liệu không đổi và không upload ảnh
    if (_.isEqual(currentData, originalData) && !image) {
      toast.warning("Không có thay đổi nào để cập nhật");
      return;
    }

    // TODO: gọi API updateUser ở đây
    let response = await putUpdateUser(userActive.id, username, role, image);
    if (response && response.EC === 1) {
      toast.error(response.EM);
      return;
    }
    toast.success("Update thành công ");
    handleClose();
    await props.fetchListUser();
  };

  // Function tạo user mới
  const handleAddNewUser = async () => {
    //valid
    const isValidEmail = validateEmail(email);
    if (!isValidEmail) {
      toast.error("Email khong hop le");
      return;
    }
    if (!password) {
      toast.error("Mat khau khong hop le");
      return;
    }

    let response = await postCreateNewUser(
      email,
      password,
      username,
      role,
      image
    );
    if (response && response.EC === 0) {
      toast.success("Them thanh cong");
      handleClose();
      await props.fetchListUser();
    }
    if (response && response.EC === 1) {
      toast.error(response.EM);
    }
  };
  const hadleSubmit = async () => {
    if (!userActive?.id) {
      handleAddNewUser();
    } else {
      handleUpdateUser();
    }
  };
  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        size="xl"
        backdrop="static"
        className="modal-add-user"
      >
        <Modal.Header closeButton>
          {userActive && userActive.id ? "Update User" : "Add New User"}
        </Modal.Header>
        <Modal.Body>
          <form className="row g-3">
            <div className="col-md-6">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                disabled={userActive && userActive.id ? true : false}
                onChange={(event) => setEmail(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                disabled={userActive && userActive.id ? true : false}
                onChange={(event) => setPassword(event.target.value)}
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">username</label>
              <input
                type="text"
                className="form-control"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label">Role</label>
              <select
                className="form-select"
                onChange={(event) => setRole(event.target.value)}
              >
                <option value="USER">USER</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div className="col-md-12">
              <label className="form-label label-upload" htmlFor="labelUpload">
                <FcPlus /> Upload File Image
              </label>
              <input
                type="file"
                id="labelUpload"
                hidden
                onChange={(event) => handleUploadImage(event)}
              />
            </div>
            <div className="col-md-12 img-preview">
              {previewImage ? (
                <img src={previewImage} alt="" />
              ) : (
                <span>Preview Image</span>
              )}
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          {mode !== "view" && (
            <Button variant="primary" onClick={() => hadleSubmit()}>
              {userActive && userActive.id ? "Update" : "Save"}
            </Button>
          )}
        </Modal.Footer>
      </Modal>
    </>
  );
};
export default ModalCreateUser;
