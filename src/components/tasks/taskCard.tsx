import "./tasks.scss";
import { Task } from "./tasks";

interface TaskCardProps{
    item: Task;
    toggleTask: (id: number, value: boolean) => void;
    updateTask: (id: number) => void;
    removeTask: (id: number) => void;
}

export default function TaskCard({ item, toggleTask, updateTask, removeTask }: TaskCardProps){
    
    return (
        <div className="task-card" key={ item.id }>
            <div className="task-card__wrapper">
                <div className={ `task-card__title ${ item.isDone && "task-card__title--done" }` }>{ item.title }</div>
                <p className={ `task-card__description ${ item.isDone && "task-card__description--done" }` }>{ item.description }</p>
            </div>
            <div className="task-card__actions">
                <input
                    className="task-card__input"
                    type="checkbox"
                    checked={ item.isDone }
                    onChange={ (e) => toggleTask(item.id, e.target.checked) }
                />
                <button className="task-card__action-button" style={{ backgroundColor: "#facc15" }} onClick={ () => updateTask(item.id) }>Изменить</button>
                <button className="task-card__action-button" style={{ backgroundColor: "#ef4444" }} onClick={ () => removeTask(item.id) }>
                    <img className="task-card__action-button-image" src="./cross.svg" alt="" />
                </button>
            </div>
        </div>
    );
}