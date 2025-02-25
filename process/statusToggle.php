<?php

include "../bootstrap/init.php";

if(!isAjaxRequest()){
    diePage("Invalid Request!");
}

if (is_null($_POST['id']) && !is_numeric($_POST['id'])) {
    dd("Wrong data");
}

echo statusToggle($_POST['id']);

?>