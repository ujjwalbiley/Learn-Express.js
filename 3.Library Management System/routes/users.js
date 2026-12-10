const express = require("express");
const { users } = require("../data/users.json");

const router = express.Router();

/**
 * Routes : /users
 * Method : GET
 * Description : Get All The List Of Users In The System
 * Access : Public
 * Parameters : None
 */
router.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    data: users,
  });
});

/**
 * Routes : /users/:id
 * Method : GET
 * Description : Get All The List Of Users In The System
 * Access : Public
 * Parameters : id
 */
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const user = users.find((each) => each.id === id);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User Not Found For Id:${id}`,
    });
  }

  res.status(200).json({
    success: true,
    data: user,
  });
});

/**
 * Routes : /users
 * Method : POST
 * Description : Create/Register A New User
 * Access : Public
 * Parameters : none
 */
router.post("/", (req, res) => {
  //req.nody Should Have The Following Fields
  const { id, name, surname, email, subscriptionType, subscriptionDate } =
    req.body;

  //Check If All The Required Fields Are Present
  if (
    !id ||
    !name ||
    !surname ||
    !email ||
    !subscriptionType ||
    !subscriptionDate
  ) {
    return res.status(400).json({
      success: false,
      message: "Please Provide All The Required Fields",
    });
  }

  //Check If User Already Exists
  const user = users.find((each) => each.id === id);
  if (user) {
    return res.status(409).json({
      success: false,
      message: `User Already Exists With Id:${id}`,
    });
  }

  //If All Checks Pass, Create The User And Push It To The Users Array
  users.push({
    id,
    name,
    surname,
    email,
    subscriptionType,
    subscriptionDate,
  });

  res.status(201).json({
    success: true,
    message: "User Created Successfully",
  });
});

/**
 * Routes : /users/:id
 * Method : PUT
 * Description : Update A User By Their ID
 * Access : Public
 * Parameters : ID
 */
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { data } = req.body;

  //Check If The Users Exists
  const user = users.find((each) => each.id === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User Not Found For Id:${id}`,
    });
  }

  // Object.assign(user, data);
  // With Spread Operator
  const updateUser = users.map((each) => {
    if (each.id === id) {
      return {
        ...each,
        ...data,
      };
    }
    return each;
  });

  res.status(200).json({
    success: true,
    datas: updateUser,
    message: "User Updated Successfully",
  });
});

/**
 * Routes : /users/:id
 * Method : Delete
 * Description : Deleting A User By Their ID
 * Access : Public
 * Parameters : ID
 */
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  //Check If The Users Exists
  const user = users.find((each) => each.id === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User Not Found For Id:${id}`,
    });
  }

  //If The Exists, Filter Out The User From The Users Array
  const updateUser = users.filter((each) => each.id !== id);

  //1st Method
  // const updateUser = users.reduce((acc, each)=> {
  //     if(each.id !== id){
  //         acc.push(each)
  //     }
  //     return acc;
  // }, [])

  //     res.status(200).json({
  //         success: true,
  //         data: updateUser,
  //         message: "User Deleted Successfully"
  //     })

  //2nd Method
  // const index = users.indexOf(user);
  // users.splice(index, 1);

  res.status(200).json({
    success: true,
    data: updateUser,
    message: "User Deleted Successfully",
  });
});

// app.all('*', (req, res) => {
//     res.status(500).json({
//         message: "Not Built Yet"
//     })
// });

/**
 * Routes : /users/subscription-details/for-users
 * Method : Get
 * Description : Get All The Subscription Details Of A User By Their ID
 * Access : Public
 * Parameters : ID
 */
router.get("/subscription-details/:id", (req, res) => {

  const {id} = req.params;

  //Find The User By ID
  const user = users.find((each) => each.id === id);
  if (!user) {
    return res.status(404).json({
      success: false,
      message: `User Not Found For Id:${id}`,
    });
  }

  //Extract The Subscription Details
  const getDateInDays = (data = "") => {
    let date;
    if(data){
      date = new Date(data);
    } else {
      date = new Date();
    }
    let days = Math.floor(date.getTime() / (1000 * 60 * 60 * 24));
    return days;
  }

  const subscriptionType = (data) => {
    let date;

    if(user.subscriptionType === "Basic") {
      date = data + 90;
  } else if(user.subscriptionType === "Standard") {
      date = data + 180;
  } else if(user.subscriptionType === "Premium") {
      date = data + 365;
  } 
  return date;
} 

//Subscription Expiration Calculation
//January 1, 1970 UTC // Milliseconds
let returnDate = getDateInDays(user.returnDate);
let currentDate = getDateInDays();
let subscriptionDate = getDateInDays(user.subscriptionDate);
let subscriptionExpiration = subscriptionType(subscriptionDate);

const data = {
  ...user,
  subscriptionExpired: subscriptionExpiration < currentDate,
  subscriptionDaysLeft: subscriptionExpiration - currentDate,
  daysLeftForExpiration: returnDate - currentDate,
  returnDate: returnDate < currentDate ? "The Book Has Been Returned" : returnDate,
  fine: returnDate < currentDate ? subscriptionDate <= currentDate ? 200 : 100 : 0
}

  res.status(200).json({
    success: true,
    data
  });
});

module.exports = router;