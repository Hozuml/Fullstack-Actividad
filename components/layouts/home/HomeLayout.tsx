import {Col, Flex, Layout, Row, Typography} from "antd";
import MainHeader from "../../molecules/Header/Header";
import MainBanner from "../../organisms/MainBanner/MainBanner";
import ItemCard from "../../molecules/Card/Card";


const {Content} = Layout;
const {Title} = Typography;

const HomeLayout=()=> {
    return (
        <Flex>
            <Layout style={{background: "#f0f2f5"}}>
                {/* Header */}
                <MainHeader/>
                {/* Main Banner Section */}
                <MainBanner/>
                {/*Feautured Courses*/}
                <Content style={{padding: "60px 80px"}}>
                    <Title level={3}> Featured Courses </Title>
                    <Row gutter={[24,24]}>
                        <Col xs={24} md={8}>
                            <ItemCard
                                title={"Introduction to Python Programming"}
                                description={"Learn the basics of Python programming, including syntax, data types, and control structures."}
                                image={"assets/bf_card_1.png"}
                            />
                        </Col>
                        <Col xs={24} md={8}>
                            <ItemCard
                                title={"UI/UX Design Fundamentals"}
                                description={"Master the principles of user interface and user experience design."}
                                image={"assets/bf_card_2.png"}
                            />
                        </Col>
                    </Row>
                </Content>
                {/* Footer */}
            </Layout>
        </Flex>
    )
}

export default HomeLayout;
