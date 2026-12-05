
const User = (params) => {
    return(
        <div className="user-card">
            <h2> Name : {params.name} </h2>
            <h3> Location : Calicut </h3>
            <h4> Contact : @anas123 </h4>
        </div>
    )
}

export default User;