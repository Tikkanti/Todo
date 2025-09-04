import { selectAllTasks, insertTask, deleteTask } from '../models/Task.js' 
import { ApiError } from '../helper/ApiError.js'
 
const getTasks = async (req, res,next) => { 
  try { 
    const result = await selectAllTasks() 
    return res.status(200).json(result.rows || []) 
  } catch (error) { 
    return next(error) 
  } 
} 

const postTask = async (req, res,next) => { 
  const { task }  = req.body 
  console.log("Task to create:", task) 
  try { 
    if (!task || !task.description || task.description.trim().length === 0) { 
      return next(new ApiError('Task description is required', 400)) 
     /*  const error = new Error('Task description is required') 
      error.status = 400 
      return next(error) */ 
    } 
    const result = await insertTask(task.description) 
    return res.status(201).json({id: result.rows[0].id, description: result.rows[0].description}) 
  } catch (error) {  
 
    return next(error) 
  }         
} 

const removeTask = async (req, res, next) => {
  const {id} = req.params
  console.log(`Deleting task with id: ${id}`)

  try {
    if(!id || isNaN(id)){

      return next(new ApiError('Valid task ID is required', 400))
    }
    const result = await deleteTask(id)
    if(result.rowCount === 0){
      return next(new ApiError('Task not found', 404))
    }
    console.log(`Deleted task with id: ${id}`)
    return res.status(200).json({message: 'Task deleted', deleted: result.rows[0]})
  
    
  } catch (error) {
    return next(error)
  }
  
}



 
export { getTasks, postTask, removeTask } 