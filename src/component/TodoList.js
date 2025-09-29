import "./todolist.css";
import TodoItem from "./TodoItem";
import { useState } from "react";
function TodoList({todo, onUpdate, onDelete}) {
    const [search, setsearch] = useState("");

    function onChangeSearch(e) {
        setsearch(e.target.value);    
    }
//검색어 필터링 함수
    function getSearchResult(){
        if(search === "") {
            return todo;
        } else {
            return todo.filter(
                (it) => it.content.toLowerCase().includes(search.toLowerCase()) //특정단어가 있는 content만 걸러내어 객체반환
            );
        }
    }
    return(
        <table className="todolist-table">
                <thead>
                    <tr>
                        <th>이름</th>
                        <th>수학</th>
                        <th>영어</th>
                        <th>과학</th>
                        <th>평균</th>
                        <th>삭제</th>
                    </tr>
                </thead>
                <tbody>
                    {getSearchResult().map((it)=>(
                    <TodoItem key={it.id}{...it} onUpdate={onUpdate} onDelete={onDelete}/>
                ))}
                </tbody>
            </table>
    );
}

export default TodoList;