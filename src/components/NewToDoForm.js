import React, { useState } from 'react';

function NewToDoForm(props) {

    const [assigned, setAssigned] = useState('');
    const [description, setDescription] = useState('');

    const onAssignedChange = (event) => {
        setAssigned(event.target.value);
        console.log(assigned);
    }

    const onDescriptionChange = (event) => {
        setDescription(event.target.value);
        console.log(description);
    }

    const submitToDo = () => {
        props.addToDo(assigned, description);
        setAssigned('');
        setDescription('');
    }

    return(
        <div className='mt-5'>
            <form>
                <div className='mb-3'>
                    <label className='form-label'>Assigned</label>
                    <input 
                        type='text'
                        className='form-control'
                        required
                        onChange={onAssignedChange}
                        value={assigned}
                    >
                    </input>
                </div>
                <div className='mb-3'>
                    <label className='form-label'>Description</label>
                    <textarea 
                        className='form-control' 
                        rows={3} 
                        required
                        onChange={onDescriptionChange}
                        value={description}
                    >
                    </textarea>
                </div>
                <button 
                    type='button'
                    className='btn btn-primary mt-3'
                    onClick={submitToDo}
                >
                    Add To Dos
                </button>
            </form>
        </div>
    )

}
export default NewToDoForm