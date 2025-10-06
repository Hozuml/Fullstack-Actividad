import React from "react";
import {Typography} from "antd";

const {Title,Paragraph}=Typography;

const TextBanner =()=>{
    return (
        <>
            <Title level={1} style={{fontWeight:'bold', color:'white'}}>
                Unlock Your Potential with <br/> Expert-Led Courses
            </Title>

            <Paragraph style={{fontSize:"16px", maxWidth:"600px",margin: "0 auto", color: "white"}}>
                Explore a vast library of courses taught by industry leaders and passionate educators.
                Learn at your own pace, on your schedule.
            </Paragraph>
        </>
    )
}


export default TextBanner;
