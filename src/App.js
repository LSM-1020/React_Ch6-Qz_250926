import { useState } from 'react';
import { useRef } from 'react';
import './App.css';
import Header from './component/Header';
import TodoEditor from './component/TodoEditor';
import TodoItem from './component/TodoItem';
import TodoList from './component/TodoList';

function App() {

  const mockTodo = [
    {
      id: 0,
      name: "홍길동",
      math: 10,
      eng: 10,
      science: 10,
      avg:10
    },
    
  ];

  const [todo, setTodo] = useState(mockTodo);

  const idRef = useRef(1); //초기값 3인 ref객체 생성하여 idref에 저장
  
  function onCreate(name,math,eng,science) {
    const avg = ((Number(science)+Number(math)+Number(eng))/3).toFixed(2)
    const newItem = {
      id: idRef.current, //idRef가 현재 저장하고 있는 값을 불러옴
      name,
      math,
      eng,
      science,
      avg
    };
    setTodo([newItem,...todo]);
    //newItem->할일 객체를 생성한 후 idRef값을 1증가
    idRef.current += 1;
  }

  function onUpdate (targetId) {
    setTodo(
    todo.map((it) =>{
      //할일 아이템을 반복하다가 들어온 targetId와 현재 읽고있는 할일 아이템의 id와 일치하면 참
     
      if (it.id === targetId) {
        return {
          ...it,isDone: !it.isDone
        };
      } else {
        return it;
      }
    }))
  }

  function onDelete(targetId) {
      setTodo(todo.filter((it)=>it.id !== targetId));
      //삭제를 클릭한 id아이템을 제외한 나머지 할일 리스트를 todo에 저장
    }

  return (
    <div className="App">
      <Header />
      <TodoEditor onCreate={onCreate} />
      <TodoList todo={todo} onUpdate={onUpdate} onDelete={onDelete}/>
    </div>
  );
}

export default App;
