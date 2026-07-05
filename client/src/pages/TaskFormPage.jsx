import { useEffect } from 'react';
import {useForm} from 'react-hook-form'
import { createTask, deleteTaks, updateTaks, getTask } from '../api/tasks.api'
import {useNavigate, useParams} from 'react-router-dom'

export function TasksFormPage(){
    const {
        register, 
        handleSubmit, 
        formState: {errors},
    } = useForm();
    const navigate = useNavigate()
    const params = useParams()
    

    const onSubmit = handleSubmit(async (data) => {
        if (params.id){
            await updateTaks(params.id, data)
        }else{
            await createTask(data);
        }
        navigate("/tasks")
    });

    useEffect(() => {
        async function loadTask(){
            if (params.id){
                const {
                    data: {title, description},
                } = await getTask(params.id);
                setValue('title', title)
                setValue('descrption', description)
            }
        }
        loadTask
    }, [])

    return (
        <div>
            <form onSubmit={onSubmit}>
                <input
                 type="text"
                 placeholder="Title"
                 {...register("title", {required: true})} 
                 />
                {errors.title && <span>title is required</span>}

                <textarea 
                 rows="3"
                 placeholder="Description"
                 {...register("description", {required: true})}
                 ></textarea>
                {errors.description && <span>description is required</span>}

                <button>Save</button>
            </form>

            {params.id && <button onClick={async() => {
                const accepted = window.confirm('are you sure?');
                if (accepted) {
                    await deleteTaks(params.id);
                    navigate("/tasks");
                }
            }}
            >
                Delete
            </button>}
        </div>
    )
}