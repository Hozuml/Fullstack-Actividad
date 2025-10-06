import React from "react";
import TextBanner from "../../molecules/MainBanner/TextBanner";
import ContainerButton from "../../molecules/MainBanner/ContainerButton";


const MainBanner=()=>{
    return(
        <div
            style={{
                borderRadius: 8,
                margin: 80,
                marginLeft: 80,
                marginRight: 80,
                backgroundImage:"linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)),url('assets/bg_main_card.png')",
                backgroundSize: "100% auto",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                textAlign:"center",
                padding: "100px 20px",
            }}
        >
            <TextBanner/>
            <ContainerButton/>
        </div>
    )
}

export default MainBanner;