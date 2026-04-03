<?php
$host = "localhost";
$user = "root"; 
$pass = "basdat2024";     
$db   = "crud_app";

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die("Koneksi gagal: " . mysqli_connect_error());
}
?>