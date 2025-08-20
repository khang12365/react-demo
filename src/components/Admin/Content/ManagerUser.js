import ModalCreateUser from "./ModalCreateUser";
import "./ManageUser.scss";
import { FcPlus } from "react-icons/fc";
import { useEffect, useState } from "react";
import { getAllUser } from "../../../service/apiService";
import TableUser from "./TableUser";

const ManagerUser = () => {
  const [showModalCreateUser, setShowModalCreateUser] = useState(false);
  const [listUser, setListUser] = useState([]);

  // chay sau khi render chay
  useEffect(() => {
    fetchListUser();
  }, []);

  // tạo function khác useEffect có thể chạy từng dòng
  const fetchListUser = async () => {
    let result = await getAllUser();
    if (result && result.EC === 0) {
      setListUser(result.DT);
    }
  };
  return (
    <div className="manager-user-container">
      <div className="title">Manager User</div>
      <div className="user-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => setShowModalCreateUser(true)}
          >
            <FcPlus />
            Add new user
          </button>
        </div>
        <div className="table-user-container">
          <TableUser listUser={listUser} />
        </div>
      </div>
      <ModalCreateUser
        show={showModalCreateUser}
        setShow={setShowModalCreateUser}
        fetchListUser={fetchListUser}
      />
    </div>
  );
};

export default ManagerUser;
