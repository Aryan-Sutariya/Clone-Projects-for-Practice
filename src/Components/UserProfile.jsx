import React, { useEffect, useState } from "react";

const UserProfile = ({ profile, profilename, loginUser, login }) => {
  const [profiledata, setProfileData] = useState(loginUser);
  useEffect(() => {
    setProfileData(loginUser);
  }, []);
  //   console.log(profile);
  //   console.log(profilename);
  //   console.log(loginUser);
  //   console.log(login);
  console.log(profiledata);

  return (
    <div>
      user profile
      {/* {loginUser && (
        <div>
          <h1>{loginUser.name}</h1>
          <h1>{loginUser.email}</h1>
          <h1>{loginUser.password}</h1>
          <h1>{loginUser.created_at}</h1>
        </div>
      )} */}
      {profiledata && (
        <div>
          <h1>{profiledata.name}</h1>
          <h1>{profiledata.email}</h1>
          <h1>{profiledata.password}</h1>
          <h1>{profiledata.created_at}</h1>
        </div>
      )}
    </div>
  );
};

export default UserProfile;
