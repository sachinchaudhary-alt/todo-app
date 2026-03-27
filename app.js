const express = require('express');
const app = express();

app.use(express.json());
app.use(express.static('public'));

///isme hamara data save hoga,  
// ek array hai jisme saare tasks memory mein save hote hain.
let todos = [];


//har naye task ko ek unique number deta hai jaise 1, 2, 3 
// — taaki hum specific task ko identify kar sakein
let idCounter = 1;


// Sab todos lao ( jab browser '/todos' URL pe GET request bhejta hai 
// — matlab data maangta hai — toh server poori todos list wapas bhej deta hai JSON format mein.)
app.get('/todos', (req, res) => {
  res.json(todos);
});

// Naya todo add karo( jab user koi naya task add karta hai, browser POST request bhejta hai. Server ek naya todo object banata hai 
// — usmein id, text aur done:false hota hai — phir use todos array mein push kar deta hai)
app.post('/todos', (req, res) => {
  const todo = {
    id: idCounter++,
    text: req.body.text,
    done: false
  };
  todos.push(todo);
  res.json(todo);
});


//  jab user task pe click karta hai complete karne ke liye — PUT request jaati hai us task ki ID ke saath. Server us ID se task dhundta hai aur done value ko toggle kar deta hai 
// — matlab true tha toh false, false tha toh true
app.put('/todos/:id', (req, res) => {
  const todo = todos.find(t => t.id == req.params.id);
  if (todo) {
    todo.done = !todo.done;
    res.json(todo);
  } else {
    res.status(404).json({ error: 'Not found' });
  }
});

// Todo delete karo(DELETE request aane par hum filter use karte hain 
// — jis task ki ID match karti hai usse hata dete hain array se, baaki sab reh jaate hain.)
app.delete('/todos/:id', (req, res) => {
  todos = todos.filter(t => t.id != req.params.id);
  res.json({ message: 'Deleted' });
});



//yeh line server ko start karti hai — port 8080 pe. Port ek darwaza hota hai 
// — jaise ghar ke alag alag kamon ke liye alag darwaaze, waise hi server ke liye port hota hai. 
// Jab yeh line chalti hai toh server requests sunna shuru kar deta hai.
app.listen(8080, () => {
  console.log('Server chal raha hai port 8080 par!');
});


