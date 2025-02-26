<?php defined("BASE_PATH") or die("Access Denied!");

function insertLocation($data) {
    global $pdo;
    $query = "INSERT INTO `locations`(`title`, `lat`, `lng`, `type`) VALUES (:title, :lat, :lng, :typ)";
    $stmt = $pdo -> prepare($query);
    $stmt -> execute([":title"=>$data["title"], ":lat"=>$data["lat"], ":lng"=>$data["lng"], ":typ"=>$data["type"]]);
    return $stmt->rowCount();
}

function getLocations($params = []){
    global $pdo; $condition = "";
    if (isset($params["status"])) {
        $condition = "where verified = {$params['status']}";
    }else if (isset($params['keyword'])) {
        $condition = " WHERE verified = 1 and title like '%{$params['keyword']}%'";
    }
    $query = "SELECT * FROM locations $condition";
    $stmt = $pdo -> prepare($query);
    $stmt -> execute();
    return $stmt -> fetchAll(PDO::FETCH_OBJ);
}

function getLocation($id){
    global $pdo;
    $query = "SELECT * FROM locations where id = :id";
    $stmt = $pdo -> prepare($query);
    $stmt -> execute([":id" => $id]);
    return $stmt -> fetch(PDO::FETCH_OBJ);
}

function statusToggle($id){
    global $pdo;
    $query = "UPDATE `locations` SET `verified` = 1 - verified WHERE `locations`.`id` = :id";
    $stmt = $pdo -> prepare($query);
    $stmt -> execute([":id" => $id]);
    return $stmt -> rowCount();
}

?>