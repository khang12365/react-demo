import ModalCreateUser from "./ModalCreateUser";
import "./ManagerUser.scss";
import { FcPlus } from "react-icons/fc";
import { useEffect, useState } from "react";
import { getAllUser } from "../../../service/apiService";
import TableUser from "./TableUser";
import ModalDeleteUser from "./ModalDeleteUser";

const ManagerUser = () => {
  // state
  const [showModalCreateUser, setShowModalCreateUser] = useState(false);
  const [showModalDeleteUser, setShowModalDeleteUser] = useState(false);
  const [listUser, setListUser] = useState([]);
  const [userActive, setUserActive] = useState({});
  const [mode, setMode] = useState("create");

  // useEffect chạy 1 lần khi component mount, gọi API lấy danh sách user
  useEffect(() => {
    fetchListUser();
  }, []);

  // Function gọi API lấy danh sách người dùng
  const fetchListUser = async () => {
    let result = await getAllUser();
    if (result && result.EC === 0) {
      // Lưu danh sách user vào state
      setListUser(result.DT);
    }
  };

  // Xử lý khi click nút Update trên TableUser
  const handleClickBtnUpdate = (user) => {
    setShowModalCreateUser(true);
    setUserActive(user);
    setMode("update");
  };

  // Xử lý khi click nút View trên TableUser
  const handleClickBtnView = (user) => {
    setShowModalCreateUser(true);
    setUserActive(user);
    setMode("view");
  };

  const handleClickBtnDelete = (user) => {
    setShowModalDeleteUser(true);
    setUserActive(user);
    setMode("view");
  };
  return (
    <div className="manager-user-container">
      <div className="title">Manager User</div>
      <div className="user-content">
        <div className="btn-add-new">
          <button
            className="btn btn-primary"
            onClick={() => {
              setUserActive({}); // reset lại userActive để xóa id
              setMode("create");
              setShowModalCreateUser(true);
            }}
          >
            <FcPlus />
            Add new user
          </button>
        </div>
        <div className="table-user-container">
          <TableUser
            listUser={listUser}
            handleClickBtnUpdate={handleClickBtnUpdate}
            handleClickBtnView={handleClickBtnView}
            handleClickBtnDelete={handleClickBtnDelete}
          />
        </div>
      </div>
      <ModalCreateUser
        show={showModalCreateUser}
        setShow={setShowModalCreateUser}
        fetchListUser={fetchListUser}
        userActive={userActive}
        mode={mode}
      />
      <ModalDeleteUser
        show={showModalDeleteUser}
        setShow={setShowModalDeleteUser}
        fetchListUser={fetchListUser}
        userActive={userActive}
        mode={mode}
      />
    </div>
  );
};

export default ManagerUser;
