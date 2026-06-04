import React, { useState } from 'react';

function Loginview() {
  const [user, setuser] = useState("");
  const [password, setpassword] = useState("");
  const [show, setshow] = useState(false);

  const Show = () => {
    setshow(true);
  };

  return (
    <div class="name">
<input type="text" placeholder='enetr your username' value={user} onChange={(e)=> setuser(e.target.value)} />
<input type='text' placeholder='enter your password' value={password} onChange={(e)=> setpassword(e.target.value)}/>



      <br /><br />

      <button onClick={Show}>
        Show Details
      </button>

      {show && (
        <div>
          <h3>Username: {user}</h3>
          <h3>Password: {password}</h3>
        </div>
      )}
    </div>
  );
}

export default Loginview;