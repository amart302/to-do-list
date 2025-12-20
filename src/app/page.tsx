import "./page.scss";
import Tasks from "@/components/tasks/tasks";

export default function Home(){

  return (
    <main className="main">
      <div className="main-container">
        <Tasks />
      </div>
    </main>
  );
}
