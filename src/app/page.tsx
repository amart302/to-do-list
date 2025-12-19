import "./page.scss";
import Tasks from "@/components/tasks/tasks";

export default function Home(){

  return (
    <main className="main">
      <div className="main-container">
        <h1 className="main-container__title">To do list</h1>
        <Tasks />
      </div>
    </main>
  );
}
