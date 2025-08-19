import React, { useState } from "react";
import AddUserInfor from "./AddUserInfor";
import DisplayInfor from "./DisplayInfor";
// class MyComponent extends React.Component {
//   state = {
//     listUser: [
//       { id: 1, name: "John", age: 26 },
//       { id: 2, name: "Jane", age: 30 },
//       { id: 3, name: "Bob", age: 25 },
//     ],
//   };

//   handleAddNewUser = (userObj) => {
//     // Cah 1:
//     // this.setState({
//     //   // copy array listUser + new user
//     //   listUser: [...this.state.listUser, userObj],
//     // });

//     // Cach 2:
//     let listUserClone = [...this.state.listUser];
//     // listUserClone.push(userObj);
//     listUserClone.unshift(userObj);
//     this.setState({ listUser: listUserClone });
//   };

//   handleDeleteUser = (userId) => {
//     let listUserClone = [...this.state.listUser];
//     listUserClone = listUserClone.filter((user) => user.id !== userId);
//     this.setState({ listUser: listUserClone });
//   };
//   //JSX
//   render() {
//     // const myInfor = { name: "John", age: 26 };
//     return (
//       <div>
//         <AddUserInfor handleAddNewUser={this.handleAddNewUser}></AddUserInfor>
//         <br />
//         <DisplayInfor
//           listUser={this.state.listUser}
//           handleDeleteUser={this.handleDeleteUser}
//         ></DisplayInfor>
//         <hr />
//         {/* <DisplayInfor name={"Jane"} age="20" myInfor={myInfor}></DisplayInfor> */}
//       </div>
//     );
//   }
// }

const MyComponent = (props) => {
  const [listUser, setListUser] = useState([
    { id: 1, name: "John", age: 26 },
    { id: 2, name: "Jane", age: 30 },
    { id: 3, name: "Bob", age: 25 },
  ]);

  const handleAddNewUser = (userObj) => {
    setListUser([...listUser, userObj]);
  };

  const handleDeleteUser = (userId) => {
    setListUser(listUser.filter((user) => user.id !== userId));
  };

  return (
    <div>
      <AddUserInfor handleAddNewUser={handleAddNewUser}></AddUserInfor>
      <br />
      <DisplayInfor
        listUser={listUser}
        handleDeleteUser={handleDeleteUser}
      ></DisplayInfor>
      <hr />
      {/* <DisplayInfor name={"Jane"} age="20" myInfor={myInfor}></DisplayInfor> */}
    </div>
  );
};
export default MyComponent;
