import React, { useEffect, useState } from "react";
import MyPostTable from "../../../MyPostTable/MyPostTable";
import useAuth from "../../../../Hooks/useAuth";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import axios from "axios";

const MyPost = () => {
  const { user } = useAuth();
  const [myPosts, setMyPosts] = useState([]);
  const axiosSecure = useAxiosSecure();
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const numberOfPages = Math.ceil(pageCount / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  useEffect(() => {
    axios
      .get(
        `https://byte-forum-server.vercel.app/my-post-pagination/${user?.email}?page=${currentPage}&limit=${itemsPerPage}`
      )
      .then((response) => {
        setMyPosts(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching post data:", error);
        setMyPosts([]);
      });
  }, [currentPage, itemsPerPage]);

  // 🔢 Get total post count
  useEffect(() => {
    axios
      .get(
        `https://byte-forum-server.vercel.app/user-post-count/${user?.email}`
      )
      .then((res) => {
        setPageCount(res.data.count || 0);
      })
      .catch((err) => {
        console.error("Error fetching count:", err);
        setPageCount(0);
      });
  }, [axios, user?.email]);
  
  useEffect(() => {
    // if (user?.email) {
    axiosSecure
      .get(`user/${user.email}`)
      .then((response) => {
        setMyPosts(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setMyPosts([]);
      });
    // }
  }, [user?.email, axiosSecure]);

  const handleItemsPerPage = (e) => {
    const val = parseInt(e.target.value);
    setItemsPerPage(val);
    setCurrentPage(0);
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < numberOfPages - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th></th>
              <th>Post Title</th>
              <th>Number of Votes</th>
              <th>Comment Button</th>
              <th>Delete Button</th>
            </tr>
          </thead>
          <tbody>
            {myPosts.map((myPost) => (
              <MyPostTable
                myPosts={myPosts}
                setMyPosts={setMyPosts}
                key={myPost._id}
                myPost={myPost}
              ></MyPostTable>
            ))}
          </tbody>
        </table>
        {/* Pagination */}
        <div className="text-center space-x-1 mt-4">
          <button
            onClick={handlePrev}
            disabled={currentPage === 0}
            className="btn btn-sm btn-outline"
          >
            Prev
          </button>
          {pages.map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`btn btn-sm ${
                page === currentPage ? "btn-primary" : "btn-outline"
              }`}
            >
              {page + 1}
            </button>
          ))}
          <button
            onClick={handleNext}
            disabled={currentPage === numberOfPages - 1}
            className="btn btn-sm btn-outline"
          >
            Next
          </button>

          <select
            className="ml-4 border px-2 py-1 rounded"
            value={itemsPerPage}
            onChange={handleItemsPerPage}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default MyPost;
