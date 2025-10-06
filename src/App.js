import React from "react";
import "./App.css";
import UserList from "./features/users/components/UserList";

function App() {
  return (
    <div className="App">
      <header>
        <h1>Management Users System</h1>
      </header>

      <main>
        <UserList />
      </main>
    </div>
  );
}

export default App;
