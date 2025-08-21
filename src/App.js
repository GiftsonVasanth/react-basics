import logo from './logo.svg';
import React, { useState } from 'react';
import './App.css';
import './components/ToDoRowItem';
import ToDoTable from './components/ToDoTable';
import NewToDoForm from './components/NewToDoForm';

function App() {

  const [showNewToDoForm, setShowNewToDoForm] = useState(false);

  const [toDoList, setToDoList] = useState(
    [
      {
        rowNumber: 1,
        rowDescription: 'Learn React',
        rowAssigned: 'Me'
      },
      {
        rowNumber: 2,
        rowDescription: 'Learn Redux',
        rowAssigned: 'Me'
      },
      {
        rowNumber: 3,
        rowDescription: 'Learn React Router',
        rowAssigned: 'Me'
      },
      {
        rowNumber: 4,
        rowDescription: 'Learn React Bootstrap',
        rowAssigned: 'Me'
      }
    ]
    ) 

  const toDoOnClick = () => {
    if (toDoList.length > 0) {
      const newToDo = {
        rowNumber: toDoList.length + 1,
        rowDescription: 'Learn something new',
        rowAssigned: 'Me'
      };
      // When we use the above, we will not see the new item in the UI. In order to achieve that, we may need to use state.

      setToDoList(toDoList => [...toDoList, newToDo]);
      console.log("Added To DO");
      console.log(toDoList);
    }
  }

  const addToDo = (assigned, description) => {
    let rowNumber = 0;
    if (toDoList.length > 0) {
      rowNumber = toDoList[toDoList.length - 1].rowNumber + 1;
    } else {
      rowNumber = 1;
    } 
      
    const newAddToDo = {
      rowNumber: rowNumber,
      rowDescription: description,
      rowAssigned: assigned
    };
    setToDoList(toDoList => [...toDoList, newAddToDo]);
  }


  const deleteToDo = (rowNumber) => {
    let filtered = toDoList.filter(
      function(value) {
        return value.rowNumber !== rowNumber;
      }
    );
    setToDoList(filtered);
  }

  return (
    // Here it is called className instead of class because bootstrap uses JSX. 
    <div className='mt-5 container'>
      <div className='card'>
        <div className='card-header'>
          Your To Do's
        </div>
        <div className='card-body'>
            <ToDoTable 
               toDoList={toDoList}
               deleteToDo={deleteToDo}
            />
            <button 
              className='btn btn-primary'
              onClick={ () => setShowNewToDoForm(!showNewToDoForm)}>
                { showNewToDoForm ? 'Close Form' : 'Add New to Do' } 
            </button>
            {
              showNewToDoForm &&
              <NewToDoForm
                addToDo={addToDo}
              />

            }
            
        </div>
      </div>
    </div>
  );
}

export default App;
