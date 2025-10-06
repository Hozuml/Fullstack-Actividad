import React from "react";
import {Card} from "antd";

interface ItemCardProps{
    title: string;
    description: string;
    image: string;
}

const ItemCard=({title, description, image}: ItemCardProps)=>{
    return (
        <Card
            hoverable
            cover={<img alt="Python" src={image} />}
         >
            <Card.Meta
                title={title}
                description={description}
            />
        </Card>
    )
}

export default ItemCard;