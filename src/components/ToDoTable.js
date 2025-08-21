import ToDoRowItem from "./ToDoRowItem";

function ToDoTable(props) {
    return (
        <table className="table table-hover">
            <thead>
                <tr>
                    <th scope="column">#</th>
                    <th scope="column">Description</th>    
                    <th scope="column">Assignee</th>    
                </tr>                
            </thead>
            <tbody>
            {/* <ToDoRowItem
                rowNumber={props.toDoList[0].rowNumber}
                rowDescription={props.toDoList[0].rowDescription}
                rowAssigned={props.toDoList[0].rowAssigned}
              />
              <ToDoRowItem
                rowNumber={props.toDoList[1].rowNumber}
                rowDescription={props.toDoList[1].rowDescription}
                rowAssigned={props.toDoList[1].rowAssigned}
              />
              <ToDoRowItem
                rowNumber={props.toDoList[2].rowNumber}
                rowDescription={props.toDoList[2].rowDescription}
                rowAssigned={props.toDoList[2].rowAssigned}
              /> */}


              {/* The problem in the above implementation is that we are statically defining the required ToDoRowItem components
              But if the toDoList grows dynamically, it is not always good to add ToDoRowItem components manually.

              This can be solved by rendering lists dynamically   */}

              {
                props.toDoList.map(
                    toDo => (
                        <ToDoRowItem
                            key={toDo.rowNumber} // React  shows error - Each child in a list should have a unique "key" prop.
                            rowNumber={toDo.rowNumber}
                            rowDescription={toDo.rowDescription}
                            rowAssigned={toDo.rowAssigned}
                            deleteToDo={props.deleteToDo}
                        />
                    )
                )
              }
            </tbody>
        </table>
    )
}

export default ToDoTable;