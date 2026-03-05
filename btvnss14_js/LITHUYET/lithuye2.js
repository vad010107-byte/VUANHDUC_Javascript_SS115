console.log("Hello world");

let todos = [
    {id:0 ,name:"Chơi Game", isDOne: true},
    {id:1 ,name:"Nghe nhạc", isDOne: false},
    {id:2 ,name:"Xem phim", isDOne: true},
];

//CRUD 
//Read: đổ hết dữ liệu tên công việc ra giao diện html
const renderData = () =>{

    // Lấy element thẻ cha chứa dữ liệu 
    let listElement = document.getElementsByClassName("listMenu")[0];

    // Clear dữ liệu cũ 
    listElement.innerHTML = ``;
    todos.forEach((todo)=>{
        //createElement : Tạo ra thẻ mới trong HTML
        let itemElement = document.createElement("li");

        //Thêm nội dung
        // itemElement.innerText = todo.name;
        itemElement.innerHTML = `<div style = "padding : 10px">
                                    ${todo.name}
                                    <button>Chỉnh sửa</button>
                                    <button>Delete</button>
                                </div>`        

        // appendChild:Thêm vào DOM
        listElement.appendChild(itemElement);
    });

};
renderData();

// Create:thêm công việc

const handleAddTodo = ()=>{
    let inputElement = document.getElementById("input-todo");
    let newName = inputElement.value;
    console.log(newName);


    let newTodo = {
        id : Date.now(),
        name: newName,
        isDOne:false,
    };
    todos.push(newTodo);
    renderData();
};
handleAddTodo();

let buttonAddElement = document.getElementsByTagName("button")[0];
buttonAddElement.addEventListener("click", handleAddTodo);











