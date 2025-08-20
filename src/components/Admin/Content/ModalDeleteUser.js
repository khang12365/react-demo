import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { toast } from "react-toastify";
import { deleteUser } from "../../../service/apiService"; // Giả sử bạn đã có API xóa user

const ModalDeleteUser = (props) => {
  const { show, setShow, userActive, fetchListUser } = props; // userActive là object user muốn xóa

  const handleClose = () => {
    setShow(false); // Đóng modal
  };

  const handleDeleteUser = async () => {
    if (!userActive || !userActive.id) return;
    try {
      const response = await deleteUser(userActive.id); // Gọi API xóa
      if (response && response.EC === 0) {
        toast.success("Xóa user thành công");
        handleClose(); // Đóng modal
        fetchListUser(); // Reload danh sách user
      } else {
        toast.error(response.EM || "Xóa user thất bại");
      }
    } catch (error) {
      toast.error("Lỗi server, không thể xóa user");
    }
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      size="md"
      backdrop="static"
      centered
      className="modal-delete-user"
    >
      <Modal.Header closeButton>
        <Modal.Title>Xóa User</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        Bạn có chắc muốn xóa user <strong>{userActive?.username || "?"}</strong>{" "}
        không?
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Hủy
        </Button>
        <Button variant="danger" onClick={handleDeleteUser}>
          Xóa
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ModalDeleteUser;
