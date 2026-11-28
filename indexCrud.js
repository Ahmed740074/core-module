const http = require('http');
const fs = require('fs');
const path = require('path');

const usersFile = path.join(__dirname, 'users.json');

const readUsers = () => {
    if (!fs.existsSync(usersFile)) {
        fs.writeFileSync(usersFile, '[]');
        return [];
    }

    const data = fs.readFileSync(usersFile, 'utf-8');
    return data.trim() ? JSON.parse(data) : [];
};

const saveUsers = (users) => {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

let users = readUsers();
users = users.map((user, index) => ({
    id: user.id ?? index + 1,
    ...user
}));
saveUsers(users);

// get All user =>/users get
// get one uesr =>/profile gte
// create user =>/users post 
// update user =>users put
// delete user =>users delete
const srever = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;
    const write = (message)=>{
        res.write(message)
        res.end()
    }
    if(url === '/users' ){
      if(method=='GET'){ //get All user
        write(JSON.stringify(users));
    }else if( method==='POST'){

        let data = "";
        req.on('data',(chunk)=>{
            data +=chunk;       
        });
        req.on('end',()=>{
            data = JSON.parse(data) 
            const email = data.email
               const userIndex = users.findIndex((t)=>{
                if(t.email === email){
                    return true
                }
            });
            if(userIndex > -1){
                return write('email oredy exst');
            }
            users.push(data)
            write("user added successfally")                       
        });




    }else if( method=='PATCH'){
        
           let data = "";
        req.on('data',(chunk)=>{
            data +=chunk;       
        });
        req.on('end',()=>{
            data = JSON.parse(data) 
            const email = data.email
               const userIndex = users.findIndex((t)=>{
                if(t.email === email){
                    return true
                }
            });
            if(userIndex == -1){
                return write('Email Note Found');
            }

            users[userIndex].age=data.age
            users[userIndex].name=data.name
            users[userIndex].gender=data.gender

            write("user Updated successfally")                       
        });




    }else if( method=='DELETE'){

        
           let data = "";
        req.on('data',(chunk)=>{
            data +=chunk;       
        });
        req.on('end',()=>{
            data = JSON.parse(data) 
            const email = data.email
               const userIndex = users.findIndex((t)=>{
                if(t.email === email){
                    return true
                }
            });
            if(userIndex == -1){
                return write('Email Note Found');
            }
            users =users.filter((t,i)=>{
                return i != userIndex;
            })
           
            write("user deleted successfally")                       
        });


    }
    }else if(url.startsWith('/users/') && method ==='GET'){
        users = readUsers();
        const id = Number(url.split('/')[2]);
        const userIndex = users.findIndex((t) => Number(t.id) === id);
        if(userIndex == -1){
            return write('User Not Found');
        }
        write(JSON.stringify(users[userIndex]));
    }else{
        write("urle  note found");
    }


}); 
srever.listen(3000);