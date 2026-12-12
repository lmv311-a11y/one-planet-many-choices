import forestImage from "../assets/images/main-image.png";
import city from "../assets/images/city.png";
import factory from "../assets/images/toy-factory.png";
import pollution from "../assets/images/pollution-consequences.jpg";
import littering from "../assets/images/littered-forest.png";
import solution from "../assets/images/solution.jpg";
import planet from "../assets/images/split-world-globe.png";


const scenes = [
  
  {
    id: 1,
    story: `Hello, my friend! I'm so happy you're here! Welcome to my home!

            My name is Arthur, and I'm a little bunny! 🐰🌳 I live in this beautiful forest with my family and lots of wonderful animal friends.

            We love playing, exploring, and enjoying everything our beautiful forest has to offer!

            Would you like to meet my friends? They're so excited to meet you! Look! They're bouncing up and down with excitement! Click on each one to say hello and get to know them!`,
    image: forestImage,
    className: "forest-image",
    alt: "forest and animal illustration",
  },

  {
    id: 2,
    story: `Hey, buddy! You're back already? That was fast! 🐰 I'm so happy to see you again!

            Did you have fun meeting my animal friends? They're wonderful, aren't they? I knew you would love them!

            Guess what? Lately, more and more people have been visiting our beautiful forest! They love walking under the tall trees, breathing the fresh air, and enjoying the peaceful sounds of nature.

            Some people love our forest so much that they want to build a city nearby so families can move here!! What do you think? Should we let them build a city? 
            
            Click Yes to build the city, or stay here and enjoy our beautiful forest!`,
    
    
    
    image: forestImage,
    className: "forest-image",
    alt: "forest and animal illustration",
  },

  {
    id: 3,
    story: `Hey, buddy! You won't believe how much has changed since we built the city! 🐰🏙️

            There are so many new people, busy streets, and families moving in! Everywhere I look, children are running around, laughing, and playing together.

            But guess what? I've noticed something strange. Some of the children seem a little sad because there aren't enough toys or toy stores nearby.

            Hmm... I have an idea! What if we built a toy factory to make lots of wonderful toys for all the children? Imagine how happy they would be!

            What do you think, buddy? Should we build a toy factory?

            Click Yes to build the factory and discover what happens next!`,
    
    image: city,
    alt: "image of a city",
    className: "city-image",
  },
  {
    id: 4,
    story: 
        `Oh, buddy! Our new toy factory is finally here! 🐰

        But something sad has happened! More trees have been cut down to make room for the factory, buildings, and roads.

        This is called URBANIZATION. It's when natural areas, like our forest, are replaced by houses, roads, and buildings.

        Sadly, many of my animal friends have lost their homes and had to move away. Our beautiful forest is slowly disappearing!.`,

    image: factory,
    className: "factory-image",
  },
  {
    id: 5,
    story: `Oh no, buddy! Look at our forest!  There's so much smoke in the air! The air is becoming dirty and unhealthy, making it harder for people and animals to breathe. 
            
            Factories and cars release gases like carbon dioxide (CO₂), which traps heat and warms our planet. 
            
            Remember our beautiful trees? We have fewer of them now! Trees help keep our air clean by absorbing CO₂ and releasing oxygen, which we need to breathe. 
            
            I'm really worried, buddy. What do you think will happen next?`,
    image: pollution,
    className: "pollution-image",
  },

  {
    id: 6,
    story: 
        `Buddy! Things are getting even worse! Now there's trash scattered all over our beautiful forest!

        Harmful things like trash, smoke, and chemicals are making our air, water, and land dirty and unsafe for people, animals, and plants.

        Wait a minute, buddy! I know what this is called! It's POLLUTION!

        Oh no! Our forest needs help! Buddy! We need your help!

        Do you know what we can do to make our planet clean and healthy again?`,
    image: littering,
    className: "littering-image",
  },
  {
    id: 7,
    story: `I have an idea! We can start by recycling! 
    
            Recycling helps us reduce waste and protect our beautiful planet. 
            
            Look at all the trash scattered around our forest! Can you help me clean it up?
            
            Click on three pieces of trash to pick them up and help make our forest clean again!`,
    image: littering,
    className: "littering-image",
  },

  {
    id: 8,
    story: 
            `You know what else we can do? 🌳 We can plant more trees to help clean the air and give animals new homes! 

            My friend Squirrel and his family are already working hard to bring our beautiful forest back to life!
            🐿️💚 Thank you, friend, for helping us protect our forest and make our planet a better place. 
               
            You're a wonderful little Planet Protector!`,
    image: solution,
    className: "planting-image",
  },

  {
    id: 9,
    story: "",
    image: planet,
    className: "earth-image",
  },
];

export default scenes;
