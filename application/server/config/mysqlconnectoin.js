//What is this file for??
/*
* This file is to make the connection to the database.
* it will make the requests and puts, but I think it should just take a 
* string with what the function wants, and make sure there are no mysql 
* injections. and then return whatever it returns.
*/
const mysql = require('mysql');
export function mysqlObj(){
    //variables to hold information and variable to see if conenction is made
  connected = false;
  host ='';
  user = '';
  password = '';
  database = '';
  const connection = mysql.createConnection({
    host: this.host,
    user: this.user,
    password: this.password,
    database: this.database
  });

    // function to make connection
    //function to make a request
    function put(){

    }
    
    //function to put something in the database
    function get(){

    }
}
