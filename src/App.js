import './App.css';
// import CrudOperation from './Crud_operation/CrudOperation';
// import ApiCrud from './ApiCrud/ApiCrud';
// import Authendication from './Authendication/Authendication';
// import store from './Redux_crud/store';
import UserData from './Redux_crud/UserData';
import { Provider } from 'react-redux';
import User from './Redux_fetch/User';
// import store from './Redux_fetch/store';
import store from './Redux-card/store';
import CartCard from './Redux-card/CartCard'

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <CartCard/>
      </Provider>
    </div>
  );
}

export default App;
