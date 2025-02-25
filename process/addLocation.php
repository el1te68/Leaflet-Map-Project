<?php

include "../bootstrap/init.php";

if(!isAjaxRequest()){
    diePage("Invalid Request!");
}


if(insertLocation($_POST)){
    echo "Successfully submited";
}else{
    echo "Something went wrong";
}


?>