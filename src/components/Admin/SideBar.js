import { Sidebar, Menu, MenuItem, SubMenu } from "react-pro-sidebar";
import {
  FaTachometerAlt,
  FaGem,
  FaRegLaughWink,
  FaGithub,
} from "react-icons/fa";
import { DiReact } from "react-icons/di";
import { MdDashboard } from "react-icons/md";
import "./SideBar.scss"; // tự style ở đây
import { Link } from "react-router-dom";

const SideBar = ({ collapsed, toggled, handleToggleSidebar }) => {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar
        collapsed={collapsed}
        toggled={toggled}
        breakPoint="md"
        onBackdropClick={handleToggleSidebar}
        backgroundColor="#2c3e50"
      >
        <Menu>
          <MenuItem
            icon={<DiReact size="2em" color="#00bfff" />}
            component={<Link to="/" />}
          >
            Hỏi Dân IT
          </MenuItem>
        </Menu>

        <Menu>
          <MenuItem icon={<MdDashboard />} component={<Link to="/admins" />}>
            Dashboard
          </MenuItem>

          <SubMenu label="Features" icon={<FaGem />}>
            <MenuItem component={<Link to="/admins/manager-user" />}>
              Quản lý Users
            </MenuItem>
            <MenuItem> Quản lý Bài Quiz </MenuItem>
            <MenuItem> Quản lý Câu Hỏi </MenuItem>
          </SubMenu>
        </Menu>
      </Sidebar>
    </div>
  );
};

export default SideBar;
