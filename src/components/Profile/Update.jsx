import React, { useContext, useRef } from "react";
import { Form, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";

const Update = () => {
  const navigate = useNavigate();

  const { user, updateUser, setUser, setLoading } = useContext(AuthContext);
  const form = useRef(null);
  const handleUpdate = (e) => {
    const name = e.target.name.value;
    const photoUrl = e.target.photo.value;
    const userData = {
      displayName: name,
      photoURL: photoUrl,
    };
    updateUser(userData)
      .then(() => {
        setUser({
          ...user,
          displayName: name,
          photoURL: photoUrl,
        });
        navigate(-1);
        setLoading(false);
        form.current.reset();
      })
      .catch((error) => console.log(error));
  };
  return (
    <form onSubmit={handleUpdate} ref={form} className="space-y-4">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border  w-2xl  p-7">
        <legend className="fieldset-legend">Update Profile</legend>

        <label className="label">Name</label>
        <input
          type="text"
          name="name"
          placeholder="Your name"
          className="input rounded-2xl p-6 w-full"
        />
        <div>
          <label className="label">Photo</label>
          <input
            type="text"
            name="photo"
            placeholder="Your photo URL here"
            className="input rounded-2xl p-6 w-full"
          />
        </div>
        <button className="btn btn-neutral bg-amber-600 mt-4">Update</button>
      </fieldset>
    </form>
  );
};

export default Update;
