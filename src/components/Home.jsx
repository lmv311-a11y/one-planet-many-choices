import earthImage from '../assets/images/home-image.png';

const Home = () => {

    return (
        <div>
            <h1>Welcome to One Planet, Many Choices!</h1>
            <p>Are you ready to discover how your choices can change our planet?</p>
            <img src={earthImage} alt = "Planet Earth surrounded by nature"/>


        </div>    
    )  
}

export default Home;