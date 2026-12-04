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
        image: forestImage
         
    },

    {
        id:2,
        story: 'Would you like to built a city',
        image: forestImage
    },

    {   
        id:3,
        story:"the city was installed",
        image:city
    },
    {   
        id:4,
        story:"the city was installed",
        image:factory
    },
    {   
        id:5,
        story:"Urbanization and impact on the Environment",
        image:pollution
    },

    {   
        id:6,
        story:"Animals surrounded by humans waste",
        image:littering
    },

     {   
        id:7,
        story:"Planting Plants",
        image:solution
    },

     {   
        id:8,
        story:"final Image   ",
        image:planet
    },
    
]

export default scenes