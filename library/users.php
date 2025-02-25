<?php defined("BASE_PATH") or die("Access Denied!");

function isLoggedIn() {
    return isset($_SESSION['login']);
}

function login($username, $password) {
    global $admins;
    if(array_key_exists($username, $admins) and
    $password == $admins[$username]){
        $_SESSION["login"] = 1;
        return true;
    }
    return false;
}

function logout(){
    unset($_SESSION);
}


?>