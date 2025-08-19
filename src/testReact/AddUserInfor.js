import React, { useState } from "react";

// class AddUserInfor extends React.Component {
//   state = {
//     name: "",
//     age: "",
//   };

//   handelClick(event) {
//     this.setState({
//       name: "Jane",
//     });

//     this.setState({
//       age: Math.floor(Math.random() * 100),
//     });
//   }

//   handleOnMouseOver(event) {
//     console.log(event.pageX);
//   }

//   handleOnChangeInputName = (event) => {
//     console.log(event.target.value);
//     this.setState({
//       name: event.target.value,
//     });
//   };
//   handleOnChangeInputAge = (event) => {
//     console.log(event.target.value);
//     this.setState({
//       age: event.target.value,
//     });
//   };

//   handleOnSubmit = (event) => {
//     event.preventDefault();
//     console.log(this.state.name);
//     this.props.handleAddNewUser({
//       id: Math.floor(Math.random() * 100) + "-random",
//       name: this.state.name,
//       age: this.state.age,
//     });
//   };

//   handle;
//   render() {
//     return (
//       <>
//         My name {this.state.name} and age {this.state.age}
//         <div>
//           <button onClick={(event) => this.handelClick(event)}>Click</button>
//           <button onMouseOver={this.handleOnMouseOver}>HoverMe</button>
//         </div>
//         <form onSubmit={this.handleOnSubmit}>
//           <div>
//             Name
//             <input
//               value={this.state.name}
//               type="text"
//               onChange={(event) => this.handleOnChangeInputName(event)}
//             />
//           </div>
//           <div>
//             Age
//             <input
//               value={this.state.age}
//               type="text"
//               onChange={(event) => this.handleOnChangeInputAge(event)}
//             />
//           </div>
//           <button>Submit</button>
//         </form>
//       </>
//     );
//   }
// }

const AddUserInfor = (props) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleOnChangeInputName = (event) => {
    setName(event.target.value);
    // console.log(event.target.value);
    // this.setState({
    //   name: event.target.value,
    // });
  };
  const handleOnChangeInputAge = (event) => {
    // console.log(event.target.value);
    // this.setState({
    //   age: event.target.value,
    // });
    setAge(event.target.value);
  };

  const handleOnSubmit = (event) => {
    event.preventDefault();
    props.handleAddNewUser({
      id: Math.floor(Math.random() * 100) + "-random",
      name: name,
      age: age,
    });
  };
  return (
    <>
      My name {name} and age {age}
      <form onSubmit={handleOnSubmit}>
        <div>
          Name
          <input
            value={name}
            type="text"
            onChange={(event) => handleOnChangeInputName(event)}
          />
        </div>
        <div>
          Age
          <input
            value={age}
            type="text"
            onChange={(event) => handleOnChangeInputAge(event)}
          />
        </div>
        <button>Submit</button>
      </form>
    </>
  );
};
export default AddUserInfor;
