import UserClass from "./UserClass";
import User from "./User";
import React from "react";

class About extends React.Component {

    constructor(){
        super();
        console.log("parent constructor");
        
    }

    componentDidMount (){
        console.log("parent mount"); 
    }


    render(){
        console.log("parend render");
        
      return(
        <div>
            <h1>About Us</h1>
            <div>
                <UserClass name = {"Anas"} />
                <UserClass name = {"Risana"} />
                <User name = {"functional component"} />
            </div>
        </div>
    ) 
    }
    
}

export default About;