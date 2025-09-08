import React, { useEffect, useState } from "react";
import TotalPost from "./../../../TotalPost/TotalPost";
import TotalUser from "../../../TotalUser/TotalUser";
import TotalComment from "../../../TotalComment/TotalComment";
import AdminPieChart from "../../../AdminPieChart/AdminPieChart";
import TagManagement from "../../../TagManagement/TagManagement";
import useAuth from "../../../../Hooks/useAuth";
import ClientProfilePost from "../../../ClientProfilePost/ClientProfilePost";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import { Link } from "react-router";
// import ClientProfilePost from "../../../ClientProfilePost/ClientProfilePost";

const ClientProfile = () => {
  const { user } = useAuth();
  const AxiosSecure = useAxiosSecure();
  const [adminsInfo, setAdminsInfo] = useState([]);
  const [myPosts, setMyPosts] = useState([]);
  console.log(myPosts);

  useEffect(() => {
    // if (user?.email) {
    AxiosSecure.get(`users/${user?.email}`)
      .then((response) => {
        setAdminsInfo(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAdminsInfo([]);
      });
    // }
  }, [user?.email, AxiosSecure]);

  const { name, email, photo, membership } = adminsInfo;

  useEffect(() => {
    // if (user?.email) {
    AxiosSecure.get(`my-post/user/${user?.email}`)
      .then((response) => {
        setMyPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setMyPosts([]);
      });
    // }
  }, [user?.email, AxiosSecure]);

  return (
    <div className="w-10/12 mx-auto space-y-10">
      <div className="flex items-center gap-5 rounded-xl bg-base-200 shadow-sm px-5 py-5">
        <div className="relative">
          <img className="rounded-full w-20 h-20" src={photo} alt="" />
          {membership === "Gold" ? (
            <img
              className="absolute top-12 -right-0 w-24 h-20"
              src="https://i.postimg.cc/sxTSZ1Tf/badge.png"
              alt=""
            />
          ) : (
            <img
              className="absolute top-12 -right-0 w-24 h-20"
              src="https://i.postimg.cc/Pq4w2sGS/bronze-badge.png"
              alt=""
            />
          )}
        </div>
        <div>
          <h2>{name}</h2>
          <p>{email}</p>
          <button className="badge badge-secondary">{membership}</button>
        </div>
      </div>
      <div className="space-y-5">
        {myPosts.length === 0 ? (
          <div className="max-w-xl mx-auto bg-white shadow-md rounded-lg p-8 text-center">
            <h2 className="text-red-500 text-2xl font-semibold mb-4">
              No Post Found. To Create Post..
            </h2>
            <Link
              to="/dashboard/add-post"
              className="inline-block px-6 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-md transition"
            >
              Click Here
            </Link>
          </div>
        ) : (
          myPosts.map((myPost) => (
            <ClientProfilePost
              key={myPost._id}
              myPost={myPost}
            ></ClientProfilePost>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientProfile;
