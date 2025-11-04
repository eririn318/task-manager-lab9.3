// import type{User} from './UserList'

// interface UserprofileCardProps {
//     user: User;
// }
// function UserProfileCard({user}: UserprofileCardProps) {
//     return(
//         <div>
//                 <div key={user.id}>
//                     {/* display each id(1-4) */}
//                     <h4>Name: {user.name}</h4>
//                     <p>Email: {user.email}</p>
//                 </div>

//         </div>
//     )
// }

// export default UserProfileCard




//updated version from above
import type { User } from "./UserList";

interface UserProfileCardProps {
  user: User;
}

function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <div>
      <h4>Name: {user.name}</h4>
      <p>Email: {user.email}</p>
    </div>
  );
}

export default UserProfileCard;