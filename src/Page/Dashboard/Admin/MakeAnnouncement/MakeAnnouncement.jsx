import React from "react";
import Swal from "sweetalert2";
import useAuth from "../../../../Hooks/useAuth";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";

const MakeAnnouncement = () => {
  const axiosSecure = useAxiosSecure();

  const { user } = useAuth();
  const handleCreateUsers = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const groupData = Object.fromEntries(formData.entries());

    console.log(groupData);
    axiosSecure.post("announcement-data", groupData).then((data) => {
      console.log(data.data);
      if (data.data.insertedId) {
        Swal.fire({
          title: "Successfully Announcement Added!",
          icon: "success",
          draggable: true,
        });
        form.reset();
      }
    });
  };
  return (
    <div className="max-w-11/12 mx-auto my-16">
      <h2 className="text-[#129ee7] text-center pb-5 font-bold text-5xl">
        Create Post
      </h2>
      <form onSubmit={handleCreateUsers} className="max-w-2/3 mx-auto">
        <div className="grid grid-cols-1 gap-5">
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Author Image</label>
            <input
              type="url"
              className="input w-full outline-2 outline-[#129ee7]"
              name="photo"
              placeholder="Image Url"
              defaultValue={user.photoURL}
              readOnly
              required
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Author Name</label>
            <input
              type="text"
              className="input w-full outline-2 outline-[#129ee7]"
              name="name"
              placeholder="Name"
              defaultValue={user.displayName}
              readOnly
              required
            />
          </fieldset>
          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Title</label>
            <input
              type="text"
              className="input w-full outline-2 outline-[#129ee7]"
              name="title"
              placeholder="Post Title"
              required
            />
          </fieldset>

          <fieldset className="fieldset bg-base-200 border-base-300 rounded-box border p-4">
            <label className="label">Description</label>
            <textarea
              className="textarea h-36 w-full outline-2 outline-[#129ee7]"
              name="description"
              placeholder="Post Description"
              required
            ></textarea>
          </fieldset>
        </div>

        <button className="relative inline-block px-4 py-2 font-medium group w-full mt-5">
          <span className="absolute inset-0 w-full h-full transition duration-200 ease-out transform translate-x-1 translate-y-1 bg-[#129ee7] group-hover:-translate-x-0 group-hover:-translate-y-0"></span>
          <span className="absolute inset-0 w-full h-full bg-[#129ee7] border-2 border-[#129ee7] group-hover:bg-[#129ee7]"></span>
          <span className="relative text-white">Make Post</span>
        </button>
      </form>
    </div>
  );
};

export default MakeAnnouncement;
