//DOM - Document Object Model
        //DOM là một chuẩn để truy cập và thao tác với các phần tử HTML, CSS

        //element: là một phần tử HTML, ví dụ: <div>, <p>, <h1>, ...
        // cách truy xuất
        // cách lấy các thẻ trong js
        console.log({document});
        // cách lấy thẻ bằng id
        const itemElement = document.getElementById("item_01");
        console.log({itemElement});
        const listElement = document.getElementById("list");
        console.log({listElement});
        // cách lấy thẻ bằng class
        const listItemElements = document.getElementsByClassName("item");
        console.log({listItemElements});
        console.log(listItemElements.length);
        console.log(Array.from(listItemElements));


        Array.from(listItemElements).forEach((element) => {
            console.log(element.innerText);
        });

        // cách lấy thẻ bằng tag name
        const ulElements = document.getElementsByTagName("ul");
        console.log({data: ulElements[0]});
        // cách lấy thẻ bằng querySelector
        const firstItemElement = document.querySelector(".item");
        console.log({firstItemElement});
        // cách lấy tất cả thẻ bằng querySelectorAll
        const allItemElements = document.querySelectorAll(".item");
        console.log({allItemElements});

        const listElementBy = document.getElementById("list");
        // innerText: lấy ra text của phần tử
        console.log(listElementBy.innerText);
        // innerHTML: lấy ra HTML của phần tử
        console.log(listElementBy.innerHTML);
        // textContent: lấy ra text của phần tử, bao gồm cả khoảng trắng
        console.log(listElementBy.textContent);

        // thay đổi nội dung của phần tử
        const itemElementBy = document.querySelectorAll("#item_01")[0];
        itemElementBy.innerText = "Xem phim";

        // classList: lấy ra danh sách class của phần tử
        console.log(itemElementBy.classList);
        // thêm class cho phần tử
        itemElementBy.classList.add("active");
        // xóa class của phần tử
        itemElementBy.classList.remove("item");
        // contains: kiểm tra xem phần tử có chứa class hay không
        console.log(itemElementBy.classList.contains("active"));
        // toggle: nếu phần tử có class thì xóa, nếu không có thì thêm
        itemElementBy.classList.toggle("active");
        // style: thay đổi style của phần tử
        itemElementBy.style.color = "blue";

        console.log({itemElementBy });

        console.log(itemElementBy.parentElement);

        console.log(itemElementBy.parentElement.lastChild);ssx