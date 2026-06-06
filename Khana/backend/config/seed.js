import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Outlet from '../models/Outlet.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/uni-cafes';

const outletsData = [
  {
    id: "dice-n-sip",
    name: "Dice n Sip",
    description: "Indian cuisine with a modern twist, perfect for board game sessions",
    image: "/cafes/Dice n Sip - 1.jpg",
    maxCapacity: 60,
    occupancy: 0,
    menu: [
      {
        name: "Kadhaai Paneer",
        description: "Cottage cheese cubes in rich tomato gravy with aromatic spices",
        price: 180,
        rating: 4,
        image: "https://cdn.zeptonow.com/production///tr:w-600,ar-100-100,pr-true,f-auto,q-80/web/recipes/kadai-paneer.png"
      },
      {
        name: "Chilly Potato",
        description: "Crispy potato slices tossed in spicy sauce with onions and capsicum",
        price: 120,
        rating: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1mVAju22bnIsBceoWZ8FeoWcLq0d_mVnTCA&s"
      },
      {
        name: "Aloo Tikki Chat",
        description: "Crispy potato patties topped with yogurt, chutneys, and crunchy sev",
        price: 80,
        rating: 4,
        image: "https://www.honeywhatscooking.com/wp-content/uploads/2020/10/Aloo-Tikki-Chaat61.jpg"
      }
    ]
  },
  {
    id: "georgia",
    name: "Georgia",
    description: "Quick bites, coffee, and comfort food",
    image: "/cafes/Georgia.jpg",
    maxCapacity: 45,
    occupancy: 0,
    menu: [
      {
        name: "Cold Coffee",
        description: "Refreshing cold coffee with milk and ice",
        price: 120,
        rating: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6Q746H6fVkLmVj3E_MwVk_-L6NzGOrRG4EtIjIqn7dJubvuzTNOJ5Lf3loJaACPq9JUY&usqp=CAU"
      },
      {
        name: "Paneer Sandwich",
        description: "Grilled paneer with fresh vegetables and mayo",
        price: 100,
        rating: 4,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=800"
      },
      {
        name: "Masala Maggi",
        description: "Classic Maggi noodles with Indian spices and vegetables",
        price: 60,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKcem_x-ZYBkXQ8S75qyNvJCtpZL6cGDY67g&s"
      }
    ]
  },
  {
    id: "basil",
    name: "Basil",
    description: "Where every sip is a burst of freshness!",
    image: "/cafes/Basil.jpg",
    maxCapacity: 30,
    occupancy: 0,
    menu: [
      {
        name: "Watermelon Juice",
        description: "Fresh watermelon juice with mint leaves",
        price: 80,
        rating: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTIsvp2Slh3V-kiN7WlvxgQg3nC3yeKdCh3Q&s"
      },
      {
        name: "Millet Veggie Sandwich",
        description: "Healthy sandwich made with millet bread, fresh vegetables, and a special sauce",
        price: 120,
        rating: 4,
        image: "https://i0.wp.com/www.blissofcooking.com/wp-content/uploads/2017/12/Millet-And-Vegetable-Pattie-Sandwich-MOP.jpg?resize=740%2C433&ssl=1"
      },
      {
        name: "Red Carrot Beetroot",
        description: "Fresh carrots and beetroot with a tangy dressing",
        price: 100,
        rating: 4,
        image: "https://static.toiimg.com/thumb/msid-110705686,width-1280,height-720,resizemode-4/110705686.jpg"
      }
    ]
  },
  {
    id: "subway",
    name: "Subway",
    description: "Fresh made-to-order sandwiches",
    image: "/cafes/Subway.jpg",
    maxCapacity: 70,
    occupancy: 0,
    menu: [
      {
        name: "Italian B.M.T.",
        description: "Pepperoni, salami, and ham with veggies",
        price: 250,
        rating: 4,
        image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?auto=format&fit=crop&q=80&w=800"
      },
      {
        name: "Veggie Delight",
        description: "Fresh vegetables with choice of sauce",
        price: 180,
        rating: 3,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNWDOqHNDi82wUUO7YTo6_ulzDkDXz9st_Qw&s"
      },
      {
        name: "Signature Wrap",
        description: "Fresh tortilla wrap with grilled chicken, vegetables, and special sauce",
        price: 220,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-jNDYbWEZ7e8DB3PaH7_lyfjZtGk4OZWBa1ecYBPk7bLVfzI-hSl_HpafsOsutZPfnBU&usqp=CAU"
      }
    ]
  },
  {
    id: "uncles",
    name: "Uncle's Cafe",
    description: "Homestyle comfort food and to-go snacks",
    image: "/cafes/Uncle Cafe- 1.jpg",
    maxCapacity: 40,
    occupancy: 0,
    menu: [
      {
        name: "Cheesy Fries",
        description: "Crispy golden fries topped with melted cheese and special seasoning",
        price: 120,
        rating: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi3OWJLaQ_WZS44qQEOUFrcv3OGGJTqXFBpQ&s"
      },
      {
        name: "Brownie With Ice Cream",
        description: "Warm chocolate brownie served with vanilla ice cream and chocolate sauce",
        price: 150,
        rating: 5,
        image: "https://i.ytimg.com/vi/9YzKnRZzHRk/maxresdefault.jpg"
      },
      {
        name: "Veg Spring Roll",
        description: "Crispy rolls filled with mixed vegetables and noodles, served with sweet chili sauce",
        price: 100,
        rating: 4,
        image: "https://www.chefkunalkapur.com/wp-content/uploads/2021/05/Veg-spring-rolls-scaled.jpg?v=1620580103"
      }
    ]
  },
  {
    id: "happiness-store",
    name: "Happiness Store",
    description: "Refreshing beverages and quick snacks",
    image: "/cafes/Happiness Store.jpg",
    maxCapacity: 35,
    occupancy: 0,
    menu: [
      {
        name: "Mix Sauce Pasta",
        description: "Pasta tossed in a blend of creamy white sauce and tangy tomato sauce with vegetables",
        price: 150,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQF6iIqHlr4T3eUqG6OtmdGpR1IwNInhfcgbw&s"
      },
      {
        name: "Paneer Fried Rice",
        description: "Fragrant basmati rice stir-fried with cubes of paneer, vegetables, and aromatic Indian spices",
        price: 180,
        rating: 4,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&q=80&w=800"
      },
      {
        name: "Mango Shake",
        description: "Creamy and refreshing mango milkshake topped with vanilla ice cream",
        price: 100,
        rating: 5,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO1FEGi0RdpyTAfkgYqhrYZBKNAYNLblsq2Q&s"
      }
    ]
  },
  {
    id: "nescafe",
    name: "Nescafe Corner",
    description: "Quick coffee fixes and light snacks",
    image: "/cafes/Nescafe- 1.jpg",
    maxCapacity: 25,
    occupancy: 0,
    menu: [
      {
        name: "Hazelnut Cappuccino",
        description: "Rich espresso with hazelnut syrup and frothy milk",
        price: 120,
        rating: 4,
        image: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=800"
      },
      {
        name: "Cheese Maggi",
        description: "Classic Maggi noodles topped with melted cheese and vegetables",
        price: 80,
        rating: 4,
        image: "https://cdn.zeptonow.com/production/tr:w-640,ar-2454-2454,pr-true,f-auto,q-80/cms/product_variant/d14b1d65-8d29-4591-82d9-030632f52084.jpeg"
      },
      {
        name: "Coffee Frappe",
        description: "Blended coffee drink with whipped cream",
        price: 150,
        rating: 4,
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800"
      }
    ]
  },
  {
    id: "ccd",
    name: "Cafe Coffee Day",
    description: "Serves fresh dairy, coffee, and quick bites.",
    image: "/cafes/CCD.jpg",
    maxCapacity: 50,
    occupancy: 0,
    menu: [
      {
        name: "Cappuccino",
        description: "Rich espresso topped with frothy milk and cocoa powder",
        price: 100,
        rating: 4,
        image: "https://vaya.in/recipes/wp-content/uploads/2019/02/Cappuccino.jpg"
      },
      {
        name: "Masala Tea",
        description: "Traditional Indian spiced tea with milk and aromatic spices",
        price: 40,
        rating: 5,
        image: "https://www.teacupsfull.com/cdn/shop/articles/Screenshot_2023-10-20_at_11.07.13_AM.png?v=1697780292"
      },
      {
        name: "Cold Coffee",
        description: "Chilled coffee with milk and ice cream",
        price: 120,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcReI9T5nEFmstt97JEfDglxTLd1fAGjKoPsoA&s"
      }
    ]
  },
  {
    id: "food-court",
    name: "Food Court",
    description: "Variety of cuisines under one roof",
    image: "/cafes/Food Court- 1.jpg",
    maxCapacity: 150,
    occupancy: 0,
    menu: [
      {
        name: "Masala Dosa",
        description: "Crispy dosa with spiced potato filling, served with sambar and chutney",
        price: 100,
        rating: 4,
        image: "https://www.mydelicious-recipes.com/home/images/120_1200_1200/mydelicious-recipes-masala-dosa-with-batter"
      },
      {
        name: "Chhole Samose",
        description: "Crispy samosas filled with spiced potatoes and peas, served with tangy chhole curry",
        price: 80,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8e8lwDTjM-z8-lwymIBKvVaYyNfVANHhKMA&s"
      },
      {
        name: "Vadapav",
        description: "Spicy potato patty in a soft bun with chutneys",
        price: 40,
        rating: 5,
        image: "https://media.istockphoto.com/id/1329212743/photo/vada-pav.jpg?s=612x612&w=0&k=20&c=K08WlL8YxjjLC5MfmuiKhHI04RZ-UGsVAQVIBKdu-QM="
      }
    ]
  },
  {
    id: "ahaar-cafe",
    name: "Ahaar Cafe",
    description: "Your go-to spot for authentic Indian comfort food and refreshing beverages",
    image: "/cafes/Ahaar Cafe.jpg",
    maxCapacity: 50,
    occupancy: 0,
    menu: [
      {
        name: "Aloo Parantha with Curd/Butter/Sabzi",
        description: "Stuffed potato parantha served with your choice of curd, butter, or sabzi",
        price: 90,
        rating: 4.5,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Aloo_Paratha_also_known_as_Batatay_Jo_Phulko.jpg/960px-Aloo_Paratha_also_known_as_Batatay_Jo_Phulko.jpg"
      },
      {
        name: "Rajma Rice",
        description: "Aromatic rice cooked with red kidney beans (pack)",
        price: 75,
        rating: 4,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrZZYV9Eu13fxu8qXT98ovX6SrG3hGOtpqPw&s"
      },
      {
        name: "Paneer Sandwich",
        description: "Grilled sandwich with spiced cottage cheese and vegetables",
        price: 60,
        rating: 4.5,
        image: "https://www.indianhealthyrecipes.com/wp-content/uploads/2019/02/paneer-sandwich.jpg"
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    console.log(`Connecting to MongoDB at ${MONGO_URI}...`);
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB Connected successfully for seeding.');

    // Clear existing data
    await Outlet.deleteMany({});
    console.log('Cleared existing Outlets data.');

    // Save outlets (this triggers status calculation automatically in pre-save hook)
    for (const item of outletsData) {
      const doc = new Outlet(item);
      await doc.save();
    }

    console.log(`Successfully seeded ${outletsData.length} Outlets into the database.`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
