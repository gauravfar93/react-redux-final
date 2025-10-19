import "./App.css";
import Counter from "./components/Counter";
import Feeds from "./components/Feeds";
import Navbar from "./components/Navbar";
import Posts from "./components/Posts";
import Todo from "./components/Todo";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      {/* <Todo/> */}
      {/* <Counter /> */}
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<h1>Home Page</h1>} />
          <Route
            path="/counter"
            element={
              <>
                <Counter />
              </>
            }
          />
          <Route
            path="/todo"
            element={
              <>
                <Todo />
              </>
            }
          />
          <Route
            path="/feeds"
            element={
              <>
                <Feeds />
              </>
            }
          />
          <Route
            path="/posts"
            element={
              <>
                <Posts />
              </>
            }
          />
          <Route path="/login" element={<h1>Dummy Login Page</h1>} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
