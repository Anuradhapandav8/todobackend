import express from 'express';
import dotenv from "dotenv";
import cors from "cors"

dotenv.config();

 
const app=express();

app.use(express.json());
app.use(cors())

const TODO_ITEMS = [
    {
        id:1,
        todoItem: "Learn React",
        priority: "High",       
        emoji: "📚",
        isDone: true,
        createdAt: new Date().toISOString()
    },
    {
        id:2,
        todoItem: "Build a ToDo App",
        priority: "Medium",
        emoji: "🛠️",
        isDone: true,
        createdAt: new Date().toISOString()
    },
    {
        id:3,
        todoItem: "Test the App",
        priority: "Low",
        emoji: "🧪",
        isDone: false,
        createdAt: new Date().toISOString()
    }
];


app.get('/health',(req,res)=>{
    res.json({
        success:true,
        message:"server is healthy",
    });
})

app.get('/todos',(req,res)=>{
    res.json({
        sucess:true,
        message:"ToDo items fetched successfully",
        data:TODO_ITEMS
    });
});

app.post('/todos',(req,res)=>{

  

    const {todoItem,priority,emoji} = req.body;

   

    const todoObject = {
        id: TODO_ITEMS[TODO_ITEMS.length - 1].id + 1,

        todoItem: todoItem,
        priority: priority,
        emoji: emoji,
        isDone:false,
        createdAt: new Date().toISOString()
    };

    TODO_ITEMS.push(todoObject);

    res.json({
        sucess:true,
        message:"ToDo items added successfully",
        data:todoObject
    });
});

app.get("/todos/search",(req,res)=>{

    const {item,priority} = req.query;

    const filteredItems = TODO_ITEMS.filter((itemObj)=>{
        if(itemObj.todoItem.toLowerCase().includes(item.toLowerCase())&& itemObj.priority==priority){
 
            return true;
        }
        return false;
    })
    res.json({
        sucess:true,
        data:filteredItems,
        message:"filtered item fetch successfully"
        
    })

});

app.get('/todos/:id',(req,res)=>{
    const {id} = req.params;
    const todoItem = TODO_ITEMS.find((item)=>{
        if(item.id === id) return item;
    }); 
    if(todoItem){
         res.json({
            success:true,
            message:"ToDo item found successfully",
            data:todoItem
        });

    } 
     else{
         res.json({
            success:false,
            message:"ToDo item not found",
            
        
        });
     }
        
        
    });

 
app.delete('/todos/:id', (req, res) => {       //: path parameter
    const { id } = req.params;
    const index = TODO_ITEMS.findIndex((item) => item.id == id);

    if (index !== -1) {
        TODO_ITEMS.splice(index, 1);
        res.json({
            success: true,
            message: "ToDo item deleted",
            data: TODO_ITEMS
        });
    } else {
        res.json({
            success: false,
            message: "ToDo item not found",
            data: TODO_ITEMS
        });
    }
});

app.patch("/todos/:id/status",(req,res)=>{
 const {id}=req.params;
 const index = TODO_ITEMS.findIndex((item) => item.id == id);

 const {isDone}=req.body;

 if(index==-1){
   return res.json({
        sucess:false,
        message:"todo item not found"
    })
 }

 else{
    TODO_ITEMS[index].isDone=isDone;
     res.json({
        sucess:true,
        data:TODO_ITEMS[index],
        message:"todo item mark done"
     })
 }


})

app.put("/todos/:id", (req, res) => {
  const { id } = req.params;

  const index = TODO_ITEMS.findIndex((item) => item.id == id);

  if (index === -1) {
    return res.json({
      success: false,
      message: "Todo item not found"
    });
  }

  const { todoItem, priority, isDone, emoji } = req.body;

  const newObj = {
    id: TODO_ITEMS[index].id,          // keep same ID
    createdAt: TODO_ITEMS[index].createdAt, // keep old created date
    todoItem,
    priority,
    isDone,
    emoji
  };

  TODO_ITEMS[index] = newObj;

  res.json({
    success: true,
    data: newObj,
    message: "Todo item updated successfully"
  });
});

const PORT = process.env.PORT || 8080


app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});
