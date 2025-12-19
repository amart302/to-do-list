"use client";

import { useState } from "react";
import "./tasks.scss";

interface Task{
    id: number,
    title: string,
    description: string,
    isDone: boolean
}

export default function Tasks(){
    const [ tasks, setTasks ] = useState<Task[]>([
        {
            id: 1,
            title: "Поиграть в кс",
            description: "Собрать пати, запустить катку",
            isDone: false
        },
        {
            id: 2,
            title: "Поиграть в кс",
            description: "Собрать пати, запустить катку",
            isDone: false
        }
    ]);

    const toggleTask = (id: number, value: boolean): void => {
        setTasks(tasks.map(item => item.id === id ? { ...item, isDone: value } : item));
    };

    const addTask = (): void => {
        const id: number = tasks.length + 1;
        const title: string = prompt("Введите название задачи") ?? "";
        const description: string = prompt("Введите название задачи") ?? "";

        const newTask = {
            id,
            title,
            description,
            isDone: false
        };

        setTasks([ ...tasks, newTask ]);
    };

    const deleteTask = (id: number): void => {
        setTasks(tasks.filter(item => item.id !== id));
    };

    return (
        <>
            <button className="main-container__add-button" onClick={ () => addTask() }>Добавить задачу</button>
            <div className="tasks-cards">
                {
                    tasks.map(item => (
                        <div className="task-card" key={ item.id }>
                            <div className="task-card__wrapper">
                                <div className={ item.isDone ? "task-card__title--done" : "task-card__title" }>{ item.title }</div>
                                <p className={ item.isDone ? "task-card__description--done" : "task-card__description" }>{ item.description }</p>
                            </div>
                            <div className="task-card__actions">
                                <input
                                    className="task-card__input"
                                    type="checkbox"
                                    checked={ item.isDone }
                                    onChange={ (e) => toggleTask(item.id, e.target.checked) }
                                />
                                <button className="task-card__delete-button" onClick={ () => deleteTask(item.id) }>
                                    <img className="task-card__delete-button-image" src="./cross.svg" alt="" />
                                </button>
                            </div>
                        </div>
                    ))
                }
            </div>
        </>
    );
}