import { useRef, useState } from "react";
import "./todoEditor.css";
function TodoEditor ({onCreate}) {

    const [name, setname] = useState("");
    const [math, setmath] = useState("");
    const [eng, seteng] = useState("");
    const [science, setscience] = useState("");
    const inputRef = useRef();

    function onChangeContent1(e) {
       setname(e.target.value) //이름
    }
     function onChangeContent2(e) {
       setmath(e.target.value) //수학
    }
     function onChangeContent3(e) {
       seteng(e.target.value) //영어
    }
     function onChangeContent4(e) {
      setscience(e.target.value) //과학
    }

    function onSubmit() {
        if(!name) { //참이면 빈칸으로 들어옴
            alert("내용을 입력해주세요");
            inputRef.current.focus();
            return;
        }
        onCreate(name,math,eng,science);
        setname("") //넘겨준 후에 할일 입력창 초기화
    }

    function onKeyDown(e) {
        if(e.keyCode === 13){ //엔터키 입력 
            onSubmit();
        } 
    }

    return(
        <div className="TodoEditor">      
            <div className="editor_wrapper">
            <input  ref={inputRef} value={name} onKeyDown={onKeyDown} onChange={onChangeContent1} placeholder="이름"></input>
            <input type="number" ref={inputRef} value={math} onKeyDown={onKeyDown} onChange={onChangeContent2} placeholder="수학"></input>
            <input type="number" ref={inputRef} value={eng} onKeyDown={onKeyDown} onChange={onChangeContent3} placeholder="영어"></input>
            <input type="number" ref={inputRef} value={science} onKeyDown={onKeyDown} onChange={onChangeContent4} placeholder="과학"></input>
            <button onClick={onSubmit}>추가</button>
            </div>
        </div>
    );
}
export default TodoEditor;