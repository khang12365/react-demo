import React, { useEffect, useState } from "react";
import "./DisplayInfor.scss";

// // stateful component
// class DisplayInfor extends React.Component {
//   // constructor(props) {
//   //   super(props);
//   //   this.state = {
//   //     isShowListUser: true,
//   //   };
//   // }
//   // // sau khi load xong component
//   // componentDidMount() {
//   //   console.log("componentDidMount");
//   //   setTimeout(() => {
//   //     document.title = "Hello";
//   //   }, 3000);
//   // }
//   // // chỉ khi nào có update thông tin thì mới thực hiện
//   // componentDidUpdate(prevProps, prevState, snapshot) {
//   //   console.log("componentDidUpdate");
//   //   //  cần so sánh quá khứ và hiện tại -> tối ưu
//   //   if (prevProps.listUser !== this.props.listUser) {
//   //     if (this.props.listUser.length === 5) {
//   //       alert("Qua nhieu nguoi");
//   //     }
//   //   }
//   // }

//   // handleShowHide = () => {
//   //   this.setState({
//   //     isShowListUser: !this.state.isShowListUser,
//   //   });
//   // };
//   render() {
//     // tự động truyền props
//     // console.log(this.props);
//     // const { name, age } = this.props; // destructuring object
//     const { listUser } = this.props;
//     return (
//       <div className="display-infor-container">
//         <img src={logo} />
//         {/* <div>
//           <span
//             // style={{ color: "red", paddingTop: "10px", paddingBottom: "10px" }}
//             onClick={() => {
//               this.handleShowHide();
//             }}
//           >
//             {this.state.isShowListUser === true ? "Hide" : "Show"} list User:
//           </span>
//         </div> */}
//         {true && (
//           <div>
//             {listUser.map((user) => {
//               return (
//                 <div key={user.id} className={+user.age > 27 ? "red" : "green"}>
//                   <div>My name's {user.name}</div>
//                   <div>Age {user.age}</div>
//                   <div>
//                     <button
//                       onClick={() => this.props.handleDeleteUser(user.id)}
//                     >
//                       Delete
//                     </button>
//                   </div>
//                   <hr />
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     );
//   }
// }

const DisplayInfor = (props) => {
  // stateless component
  const { listUser } = props;

  // isShowHideListUser sẽ có giá trị true ngay từ đầu
  // setShowHideListUser hàm dùng để cập nhật giá trị mới
  const [isShowHideListUser, setShowHideListUser] = useState(true);

  // this.state = {
  //   isShowListUser: true,
  // };
  const handleShowHide = () => {
    // this.setState={
    //   isShowListUser: !this.state.isShowListUser
    // }
    setShowHideListUser(!isShowHideListUser);
  };

  useEffect(() => {
    setTimeout(() => {
      document.title = "Hello";
    }, 3000);
  }, []);
  return (
    <div className="display-infor-container">
      <div>
        <span onClick={() => handleShowHide()}>
          {isShowHideListUser === true ? "Hide" : "Show"} List User
        </span>
      </div>
      {isShowHideListUser && (
        <div>
          {listUser.map((user) => {
            return (
              <div key={user.id} className={+user.age > 27 ? "red" : "green"}>
                <div>My name's {user.name}</div>
                <div>Age {user.age}</div>
                <div>
                  <button onClick={() => props.handleDeleteUser(user.id)}>
                    Delete
                  </button>
                </div>
                <hr />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
export default DisplayInfor;
