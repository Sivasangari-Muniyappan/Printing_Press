// OPEN CHAT
document.getElementById("chat-icon").onclick = function(){
    document.getElementById("chat-container").style.display = "flex";
};

function toggleChat(){
    document.getElementById("chat-container").style.display = "none";
}

// ENTER KEY
document.getElementById("userInput").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        sendMessage();
    }
});

// SEND MESSAGE
function sendMessage(){

    let input = document.getElementById("userInput");
    let msg = input.value;

    if(msg === "") return;

    addMessage(msg, "user");

    let reply = getReply(msg.toLowerCase());

    setTimeout(()=>{
        addMessage(reply, "bot");
    }, 500);

    input.value = "";
}

// ADD MESSAGE
function addMessage(text, type){

    let div = document.createElement("div");
    div.className = type;
    div.innerText = text;

    document.getElementById("chat-messages").appendChild(div);
}

function getReply(msg){

    /* GREETING */
    if(msg.includes("hi") || msg.includes("hello")){
        return "Hello! Welcome to Thangam Offset 😊 How can I help you?";
    }

    /* SERVICES */
    else if(msg.includes("services") || msg.includes("what do you offer")){
        return "We provide Brochure, Flyer, Magazine, Poster, Visiting Card and Sticker printing services.";
    }

    /* PRICE */
    else if(msg.includes("price") || msg.includes("cost")){
        return "Prices vary: Brochure ₹50, Flyer ₹35, Magazine ₹250. Custom pricing depends on size and design.";
    }

    /* ORDER PROCESS */
    else if(msg.includes("order") || msg.includes("how to order")){
        return "Go to Services page → Select product → Customize → Add to Cart → Proceed to Order.";
    }

    /* CUSTOMIZATION */
    else if(msg.includes("custom") || msg.includes("design")){
        return "You can customize size, shape, material, and design before placing your order.";
    }

    /* CART */
    else if(msg.includes("cart")){
        return "You can view and manage selected products in the Cart page before placing your order.";
    }

    /* TRACK ORDER */
    else if(msg.includes("track")){
        return "Go to Track Order page and enter your Order ID to check status.";
    }

    /* DELIVERY */
    else if(msg.includes("delivery")){
        return "Delivery usually takes 2–5 working days depending on order type.";
    }

    /* PAYMENT */
    else if(msg.includes("payment")){
        return "Currently, we support Cash on Delivery (COD). Online payment can be added in future.";
    }

    /* ADMIN / STATUS */
    else if(msg.includes("status")){
        return "Your order status will be updated as Confirmed → Printing → Delivered.";
    }

    /* LOGIN */
    else if(msg.includes("login") || msg.includes("account")){
        return "You can login using the Login option in the navigation bar.";
    }

    /* HELP */
    else if(msg.includes("help")){
        return "You can ask about services, price, order, tracking, delivery or payment.";
    }

    /* DEFAULT */
    else{
        return "Sorry, I didn't understand. Try asking about services, order, price, or tracking 😊";
    }
}