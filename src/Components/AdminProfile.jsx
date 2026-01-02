import React, { useState } from "react";
import User from "./user";
import { Link, Outlet } from "react-router-dom";
// function Profile() {
//   return (
//     <div className="bg-purple-400 text-3xl">
//       this is profile
//       <Link to="/profile/user">aslnfdlasdn</Link>
//     </div>
//   );
// }

// export default Profile;

const AdminProfile = () => {
  const [showUser, setShowUser] = useState(false);
  return (
    <div className="bg-purple-400  w-full h-fit">
      <h1 className="text-3xl">Admin Profile</h1>
      <button
        onClick={() => setShowUser(!showUser)}
        className="border border-black rounded-lg px-3 py-1 font-['satoshi'] tracking-wide"
      >
        User Detail
      </button>
      {/* <User /> */}
      {/* <Outlet /> */}
      {showUser && (
        <div className="mt-4">
          <User />
        </div>
      )}
    </div>
  );
};

export default AdminProfile;
