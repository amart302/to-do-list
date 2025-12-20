"use client";

import { useEffect, useState } from "react";
import "./tasks.scss";
import TaskCard from "./taskCard";

export interface Task{
    id: number;
    title: string;
    description: string;
    isDone: boolean;
}

export default function Tasks(){
    const [ tasks, setTasks ] = useState<Task[]>([
        {
            id: 1,
            title: "Поиграть в кс",
            description: "Собрать пати, зайти в игру и запустить катку",
            isDone: false
        },
        {
            id: 2,
            title: "Поиграть в Ведьмака",
            description: "Запустить стим, зайти в игру",
            isDone: false
        },
        {
            id: 3,
            title: "Выполнить задание Мовсара",
            description: "Разобрать вопросы по TypeScript",
            isDone: false
        }
    ]);

    const addTask = (): void => {
        const id: number = tasks.length + 1;
        const title: string = prompt("Введите название задачи") ?? "";
        const description: string = prompt("Введите описание задачи") ?? "";

        if(!title || !description){
            return;
        }

        const newTask: Task = {
            id,
            title,
            description,
            isDone: false
        };

        const updatedTasks: Task[] = [ ...tasks, newTask ];
        setTasks(updatedTasks);
    };

    const toggleTask = (id: number, value: boolean): void => {
        const updatedTasks: Task[] = tasks.map((item: Task) => item.id === id ? { ...item, isDone: value } : item)
        const unfulfilledTasks: Task[] = updatedTasks.filter((item: Task) => item.isDone === false);
        const completedTasks: Task[] = updatedTasks.filter((item: Task) => item.isDone === true);
        setTasks([ ...unfulfilledTasks, ...completedTasks ]);
    };

    const updateTask = (id: number): void => {
        const title: string = prompt("Введите новое название задачи") ?? "";
        const description: string = prompt("Введите новое описание задачи") ?? "";

        if(!title || !description){
            return;
        }

        const updatedTasks: Task[] = tasks.map((item: Task) => item.id === id ? { ...item, title, description } : item);
        setTasks(updatedTasks);
    };

    const removeTask = (id: number): void => {
        const updatedTasks: Task[] = tasks.filter((item: Task) => item.id !== id);
        setTasks(updatedTasks);
    };

    return (
        <>
            <div className="main-container__wrapper">
                <h1 className="main-container__title">To do list</h1>
                <button className="main-container__add-button" onClick={ () => addTask() }>Добавить задачу</button>
            </div>
            <div className="tasks-cards">
                {
                    tasks.length ?
                    tasks.map((item: Task) => (
                        <TaskCard item={ item } toggleTask={ toggleTask } updateTask={ updateTask } removeTask={ removeTask } />
                    )) :
                    <h3 className="main-container__subtitle">You don't have any tasks at the moment.</h3>
                }
            </div>
        </>
    );
}