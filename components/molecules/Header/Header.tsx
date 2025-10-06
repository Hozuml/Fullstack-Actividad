import React from "react";
import {Layout} from "antd";
import {Styles} from "./styles";
import Logo from "../../atoms/Header/Logo";
import NavBarLinks from "../../atoms/Header/Menu";
import ProfileButton from "../../atoms/Header/Perfil";

const {Header}=Layout;

const MainHeader =()=>{
    return (
        <Header style={Styles.headerStyle}>
            <Logo />
            <NavBarLinks />
            <ProfileButton />
        </Header>
    )
}

export default MainHeader;