import  { Component } from "react";


import ProductForm from './components/PTIT_CNTT4_IT104_SESSION014_EXERCISE05/ProductForm';
import GenderForm from './components/PTIT_CNTT4_IT104_SESSION014_EXERCISE06/GenderForm';
import RegisterForm from './components/PTIT_CNTT4_IT104_SESSION014_EXERCISE07/RegisterForm';
import LoginForm from './components/PTIT_CNTT4_IT104_SESSION014_EXERCISE08/LoginForm';
import TodoApp from'../../bai9-10/src/components/PTIT_CNTT4_IT104_SESSION014_EXERCISE09/TodoApp';
class App extends Component {
  render() {
    return (
      <div className="App" style={{ padding: "20px" }}>
        <h1>Bài 5: Product Form</h1>
        <ProductForm />

        <h1>Bài 6: Gender Form</h1>
        <GenderForm />

        <h1>Bài 7: RegisterForm</h1>
        <RegisterForm />

        <h1>Bài 8: LoginForm</h1>
        <LoginForm/>

        <h1>Bài 9: TodoList</h1>
        <TodoApp/>
      </div>
    );
  }
}
export default App;
