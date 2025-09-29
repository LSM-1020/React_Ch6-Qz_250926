import "./todoitem.css";
function TodoItem({ id, name, math, eng, science, onDelete, avg}) {

   
    function onClickDelete() {
        onDelete(id);
    }
    

    return(

        <tr className="student-item">
            <td >{name}</td>
            <td >{math}</td>
            <td >{eng}</td>
            <td >{science}</td>
             <td >{avg}</td>
            <td>
            <button onClick={onClickDelete}>삭제</button>
            </td>
        </tr>
    
    );
}
export default TodoItem;