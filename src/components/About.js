import UserClass from "./UserClass";
import User from "./User";
import React from "react";

class About extends React.Component {

    render(){
        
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