import React from "react";
import {Avatar, Button} from "antd";

const ProfileButton =()=>{
    return (
        <div style={{ flexDirection: "row", alignItems:"center"}}>
            <Button type= "text" color="default">
                <span style={{fontWeight: "600"}}>Log in</span>
                <Avatar src="assets/profile_icon.png"/>
            </Button>
        </div>
    )
}

export default ProfileButton;