import React, { useEffect, useState } from "react";
// import TotalPost from "./../../../TotalPost/TotalPost";
// import TotalUser from "../../../TotalUser/TotalUser";
// import TotalComment from "../../../TotalComment/TotalComment";
// import AdminPieChart from "../../../AdminPieChart/AdminPieChart";
// import TagManagement from "../../../TagManagement/TagManagement";
import useAuth from "../../../../Hooks/useAuth";
// import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import axios from "axios";

const Overview = () => {
  const { user } = useAuth();
  const [adminsInfo, setAdminsInfo] = useState([]);
  // const [totalComments, setTotalComments] = useState([]);
  // const [totalPosts, setTotalPosts] = useState([]);
  // const [totalUsers, setTotalUsers] = useState([]);
  // const axiosSecure = useAxiosSecure();
  useEffect(() => {
    // if (user?.email) {

    axios
      .get(`users/${user?.email}`)
      .then((response) => {
        setAdminsInfo(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAdminsInfo([]);
      });
    // }
  }, [user?.email, axios]);

  // useEffect(() => {
  //   // if (user?.email) {
  //   axiosSecure
  //     .get("post-data")
  //     .then((response) => {
  //       setTotalPosts(response.data || []);
  //       console.log(response);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching event data:", error);
  //       setTotalPosts([]);
  //     });
  //   // }
  // }, [axiosSecure]);

  // useEffect(() => {
  //   // if (user?.email) {
  //   axiosSecure
  //     .get("comment-data")
  //     .then((response) => {
  //       setTotalComments(response.data || []);
  //       console.log(response);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching event data:", error);
  //       setTotalComments([]);
  //     });
  //   // }
  // }, [axiosSecure]);

  // useEffect(() => {
  //   // if (user?.email) {
  //   axios
  //     .get("https://byte-forum-server.vercel.app/user-data")
  //     .then((response) => {
  //       setTotalUsers(response.data || []);
  //       console.log(response);
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching event data:", error);
  //       setTotalUsers([]);
  //     });
  //   // }
  // }, [axios]);

  const { name, email, photo } = adminsInfo;
  return (
    <div className="w-10/12 mx-auto">
      <div className="flex items-center gap-5 border-2 border-blue-50 rounded-xl bg-blue-50 px-5 py-5">
        <div className="relative">
          <img className="rounded-full w-20 h-20" src={photo} alt="" />
          <span className="badge badge-secondary absolute top-16 -right-6">
            Admin
          </span>
        </div>
        <div>
          <h2>{name}</h2>
          <p>{email}</p>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-5 items-center my-5">
        {/* <TotalPost totalPosts={totalPosts}></TotalPost>
        <TotalComment totalComments={totalComments}></TotalComment>
        <TotalUser totalUsers={totalUsers}></TotalUser> */}
      </div>
      {/* <div className="grid grid-cols-2 items-center gap-5">
        <AdminPieChart
          totalPosts={totalPosts}
          totalComments={totalComments}
          totalUsers={totalUsers}
        ></AdminPieChart>
        <TagManagement></TagManagement>
      </div> */}
    </div>
  );
};

export default Overview;
