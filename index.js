const fs = require('fs');

// console.log('hello world')

// console.log(window) // error
// console.log(document) // error
// console.log(window.document) // error


// window.setTimeout(()=>{
//     console.log('inside window.settimeout')
// }, 2000)

// setTimeout(() => {
//     console.log('inside settimeout')
// }, 2000);

// alert('message')
// window.alert('message')


// console.log(global)


// built in modules  // import / require() 
// custom in modules // 
// third party modules  // modules => install

// const  {sum , user , address}  =  require('./main')

// console.log(sum(2,5))
// console.log(user)
// console.log(address)




// let data  = fs.readFileSync('./text.txt' , {encoding: 'utf-8'});
// console.log(data);
// console.log('finished.....');


// fs.readFile('./text.txt' , {encoding: 'utf-8'} , (error, data)=>{
//     console.log(data)
// } )
// console.log('finished...')

// let data = 'Hello World From Index.js file'
// fs.writeFileSync('./text.txt' , data);
// console.log('finished')

// fs.appendFileSync('./text2.txt' , data)
// console.log('finished')



// console.log(process.argv);

// let [ ,  , command] = process.argv;

// if (command  == 'create') {
//     let [, , , title] = process.argv;
//     fs.appendFile('./data.json' ,JSON.stringify({title}) , ()=>{
//         console.log('finish');
//     })
// }


// if (command  == 'create') {
//     let [, , , title] = process.argv;
//     let todos  = JSON.parse(fs.readFileSync('./data.json' , {encoding: 'utf-8'}));
//     todos.push({title});
//     fs.writeFileSync('./data.json' , JSON.stringify(todos))
// }
// else if (command == 'list'){
//     let todos = JSON.parse(fs.readFileSync('./data.json' , {encoding: 'utf-8'}));
//     console.log(todos);
// }
// else if (command == 'delete'){
//     let [ , , , title] = process.argv;
//     let todos = JSON.parse(fs.readFileSync('./data.json' , {encoding: 'utf-8'}));
//     let index = todos.findIndex((todo)=> todo.title == title);
//     if(index == -1){
//         throw new Error('Todo Is Not Found')
//     }
//     todos.splice(index , 1);
//     fs.writeFileSync('./data.json' , JSON.stringify(todos));
// }


// self invocked function

// (function (module , exports , require , __dirname , __filename){})(module , exports , require , __dirname , __filename)





// console.log(__dirname)
// console.log(__filename)


// node repel