import forestImage from '../assets/images/main-image.png'
import city from '../assets/images/city.png'
import factory from '../assets/images/toy-factory.png'
import pollution from '../assets/images/pollution-consequences.jpg'
import littering from '../assets/images/littered-forest.png'
import solution from '../assets/images/solution.jpg'
import planet from '../assets/images/split-world-globe.png'


const scenes = [

    //TODO replace {name} as props 
    { 
        id: 1,
        story: `Hello, {name}! I'm so happy you're here! Welcome to my home!My name is Arthur, and I'm a little
                bunny 🐰🌳. I live in this beautiful forest with my family and lots of wonderful animal friends.We love playing,
                exploring, and enjoying everything our forest has to offer! Would you like to meet my friends? I can't wait to
                introduce you to everyone!come along, let's explore!`,
        image: forestImage,
        classname: "city-image",
        alt: "Story illustration"
         
    },

    {
        id:2,
        story: `Hey {name}! Did you enjoy meeting my friends? I'am glad you did! I've noticed more and more people visiting our beautiful forest lately! 
                They love walking among the trees, breathing the fresh air, and spending time in nature. Some people love our forest so much 
                that they want to build a city nearby so more families can move here!What do you think? Should we let them build a city? 
                 Click Yes to build the city, or stay here and enjoy our beautiful forest!',`,
        image: forestImage,
        classname: "city-image",
        alt: "Story illustration"
    },

    {   
        id:3,
        story:`{name}! Ever since the city was built, so many things have changed! There are more people, more activities, and lots 
                of children playing around.But I've noticed something. Some of the children are sad because there aren't enough toys 
                or toy stores nearby.Hmm... I have an idea! What if we built a toy factory to make toys for all the children? 
                Would you like to build a toy factory? Click Yes to see what happens!`,
        image:city
    },
    {   
        id:4,
        story:`Oh, {name}! The new toy factory has finally been built!But unfortunately, more trees have been cut down to make room 
               for new buildings and roads. This is called urbanization, when natural areas like our forest are replaced by cities.Sadly,
                many of my animal friends have lost their homes and had to move away. Our beautiful forest is slowly disappearing!`,
        image:factory
    },
    {   
        id:5,
        story:`Oh no, {name}! Look at our forest!  There's so much smoke in the air! The air is becoming dirty and unhealthy, 
              making it harder for people and animals to breathe. Factories and cars release gases like carbon dioxide (CO₂), which traps
             heat and warms our planet. And remember our beautiful trees? We have fewer of them now! Trees help keep our air clean by 
            absorbing CO₂ and releasing oxygen, which we need to breathe. I'm really worried, {name}. 
            What do you think will happen next?`,
        image:pollution
    },

    {   
        id:6,
        story:`{Name}!Things are getting even worse! Now there's trash scattered all over our beautiful forest! 
              Harmful things like trash, smoke, and chemicals are making our air, water, and land dirty and unsafe for people, 
              animals, and plants. Wait a minute, {name}! I know what this is called! It's POLLUTION! 
              Oh no! Our forest needs help! {Name}! We need your help!Do you know what we can do to make our planet clean and healthy again?`,
        image:littering
    },
       {id:7,
        story:`I have an idea, {name}!We can start by recycling! Recycling helps us reduce waste and protect our beautiful planet. 
              Look at all the trash scattered around our forest! Can you help me clean it up? Click on each piece of trash to pick 
              it up and help make our forest clean again!`,
        image:littering

       },

     {   
        id:8,
        story:`You know what else we can do, {name}? 🌳 We can plant more trees to help clean the air and give animals new homes! 
              My friend Squirrel and his family are already working hard to bring our beautiful forest back to life! 🐿️💚 Thank you,
              {name}, for helping us protect our forest and make our planet a better place. You're a wonderful little Planet Protector!`,
        image:solution
    },

     {   
        id:9,
        story:"",
        image:planet
    },
    
]

export default scenes