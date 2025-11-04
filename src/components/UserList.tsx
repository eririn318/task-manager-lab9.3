
//    export interface User{
//         id: number;
//         name:string;
//         email:string;
//     }
//         const users: User[] = [
//             {
//               "id": 0,
//               "email": "john@gmail.com",
//               "name": "john",
//             },
//             {
//               "id": 1,
//               "email": "john@gmail.com",
//               "name": "user1",
//             },
//             {
//               "id": 2,
//               "email": "john@gmail.com",
//               "name": "use2",
//             },
//             {
//               "id": 3,
//               "email": "john@gmail.com",
//               "name": "user3",
//             },
//             {
//               "id": 4,
//               "email": "john@gmail.com",
//               "name": "user4",
//             },
            
//           ]


// function UserList() {
//     return(
//         <div>
//             <h3>User Lists</h3>
        

//              {users.map(user =>(
//                 //get each id 
//                 <div key={user.id}>

//                      {/* display each id(1-4) */}
//                      <h4>Name: {user.name}</h4>
//                      <p>Email: {user.email}</p>
//                  </div>
//             ))} 
//         </div>
//     )
// }

// export default UserList




//updated version from above
import UserProfileCard from "./UserProfileCard";

export interface User {
    id: number;
    name: string;
    email: string;
}

const users: User[] = [
  {
    "id": 0,
    "email": "john@gmail.com",
    "name": "john",
  },
  {
    "id": 1,
    "email": "user1@gmail.com",
    "name": "user1",
  },
  {
    "id": 2,
    "email": "user2@gmail.com",
    "name": "user2",
  },
  {
    "id": 3,
    "email": "user3@gmail.com",
    "name": "user3",
  },
  {
    "id": 4,
    "email": "user4@gmail.com",
    "name": "user4",
  },
  
];

function UserList() {
  return (
    <div>
      <h2>User List</h2>


      {users.map(user => (
       <UserProfileCard user={user} key={user.id} />
      ))}
    </div>
  );
}

export default UserList;



// Activity 1: Rendering User Profiles
// Define a User interface with id (number), name (string), and email (string).
// Create an array of at least 3 User objects with unique IDs.
// Create a UserProfileCard component that accepts a user object (of type User) as a prop and renders the user’s name and email. (You can use the UserProfileCard component from the first lab as a starting point.)
// In a main component (UserList), map over the users array. For each user:
// Render the UserProfileCard component, passing the user object as a prop.
// Assign the user.id as the key prop on the UserProfileCard element.
// Wrap each UserProfileCard in an <li> tag (and ensure the key is on the li or the card, consistently).