import { Header } from "./components/Header"
import { Sidebar } from "./components/Sidebar";

import styles from "./App.module.css";
import "./global.css";
import { Post } from "./components/Post";

function App() {

  return (
    <>
    <Header />

    <div className={styles.wrapper}>
      <Sidebar />
      <main>
        <Post
          author="Lucas"
          content="lorem ipsum bla bla bla" 
        />
        <Post
          author="Lucas A"
          content="lorem ipsum bla bla bla" 
        />

      </main>
    </div>
    </>
  )
}

export default App
