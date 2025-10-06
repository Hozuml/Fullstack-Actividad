import React from "react";
import TypeButton from "../../atoms/MainBanner/TypeButton";

const ContainerButton = () => {
    return (
        <div style={{marginTop:"24px"}}>
            <TypeButton text="Explore Courses" blue={true}/>
            <TypeButton text="Sign Up" />
        </div>
    )
}

export default ContainerButton;