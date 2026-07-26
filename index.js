let products = {
    data : [
        {   
            id: "1",
            name: 'Combo Gà Rán 1',
            ingredient: '1 Fried Chickens + 1 French Fries  + 1 Pepsi (L)',
            price :'59.000₫',
            image:'https://static.kfcvietnam.com.vn/images/items/lg/D-CBO-CHICKEN-1.jpg?v=3JD814'
        },
        {
            id: "2",
            name: 'Combo Gà Rán 2',
            ingredient: '2 Fried Chickens + 1 French Fries  + 1 Pepsi (L)',
            price :'89.000₫',
            image:'https://static.kfcvietnam.com.vn/images/items/lg/D-CBO-CHICKEN-2.jpg?v=gqNoE3'
        },
        {
            id: "3",
            name: 'Combo Shrimp Burger',
            ingredient :'1 Shrimp Burger + 1 French Fries (M) + 1 Pepsi (L)' ,
            price: '79.000₫',
            image:'https://static.kfcvietnam.com.vn/images/items/lg/D-CBO-B-Shrimp.jpg?v=gqNoE3'
        },
        {
            id: "4",
            name: 'Combo Burger Zinger',
            ingredient :'1 Burger Zinger + 1 French Fries (M) + 1 Pepsi (L)' ,
            price: '77.000₫',
            image:'https://static.kfcvietnam.com.vn/images/items/lg/D-CBO-B-Zinger.jpg?v=gqNoE3'
        }

    ]
}

for(let item of products.data){
    // tạo thẻ div html bàng code js
    let card = document.createElement("div")
    // thêm class có tên "card" vào thẻ div vào thẻ div vừa tạo
    card.classList.add("card")// thẻ class card này đã set sẵn css trong file index.css


    // tạo thẻ div html bàng code js
    let imgContainer = document.createElement("div")
    // thêm class có tên "card" vào thẻ div vào thẻ div vừa tạo
    card.classList.add("image-cointainer")
    //đưa thẻ div vừa tạo với biến "imgContainer" vào thẻ div tạo vói biến card
    card.appendChild(imgContainer)

    //tạo thẻ img
    let image = document.createElement("img")
    //thêm hình ảnh vào thuộc tính scr của thẻ img bằng code js
    image.setAttribute("src",item.image)

    imgContainer.appendChild(image)
    //tạo thẻ div mới 
    let container = document.createElement("div")
    //thêm class container vào thẻ div với biến container
    container.classList.add("container")

    //tạo thẻ h5
    let name = document.createElement("h5")
    name.classList.add("product-name")
    //thêm nội dung cho thẻ html
    name.innerHTML = "item.name"

    //tạo thẻ div để hiển thị miêu tả thông tin từng item
    let ingredient = document.createElement("div")
    //đổ thông tin của sản phẩm vào thẻ div với biến ingredient
    ingredient.innerHTML = item.ingredient
    //đưa thẻ div chứa thông tin sản phẩm vào thẻ vào thẻ div có class container
    container.appendChild(ingredient)

    //tạo thẻ div chứa thông tin sản phẩm
    let price = document.createElement("div")
    //thay nội dung của sản phẩm vào thẻ div với biến price bằng thông tin của sản phẩm
    price.innerHTML = item.price
    //đưa thẻ div này vào thẻ vào thẻ div có class container
    container.appendChild(price)

    //đưa tất cả thẻ vào thẻ card
    card.appendChild(imgContainer)
    card.appendChild(container)

    //đưa các khung html với nội dung của từng item vào vùng thẻ div có id ="products "
    document.getElementById("products").appendChild(card)

}

fetch("https://6a536f7d8547b9f7111b803d.mockapi.io/KFC")