<?php
include "bootstrap/init.php";


if (isset($_GET["logout"]) && $_GET['logout'] == 1) {
    logout();
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    if(!login($_POST["username"], $_POST["password"])){
        message("Username or Password is incorrect");
    }
}
 
if (isLoggedIn()) {
    $params = $_GET ?? [""];
    $locations = getLocations($params);
    include "templates/tpl-adm.php";
} else{
    include "templates/tpl-adm-auth.php";
}

