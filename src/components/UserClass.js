import React from "react";


class UserClass extends React.Component{

    constructor(props){
       
        super(props);
         console.log("child constructor"+this.props.name)
        this.state = {
            count : 0,
            name : null
        }
    }

    componentDidMount (){
        console.log("child mount"+this.props.name); 
    }



    render(){
        console.log("child render"+this.props.name);
        
        return(
            <div className="user-card">
                <h2> Name : {this.props.name} </h2>
                <h3> Name2 : {this.state.name} </h3>
                <h4> Contact : @risana123 </h4>
                <h2>Count : {this.state.count} </h2>
                <button onClick = {()=> {
                   this.setState({
                     count:this.state.count+1,
                     name:"risana"
                   })
                }}> Count + </button>
            </div>
        )
    }
}

export default UserClass;