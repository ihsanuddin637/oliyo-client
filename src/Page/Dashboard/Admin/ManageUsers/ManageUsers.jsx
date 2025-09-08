import React, { useEffect, useState } from "react";
import ManageUsersTable from "./../../../ManageUsersTable/ManageUsersTable";
import axios from "axios";

const ManageUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const numberOfPages = Math.ceil(pageCount / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  useEffect(() => {
    axios
      .get(
        `https://byte-forum-server.vercel.app/user-data-pagination/?page=${currentPage}&limit=${itemsPerPage}`
      )
      .then((response) => {
        setAllUsers(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching post data:", error);
        setAllUsers([]);
      });
  }, [currentPage, itemsPerPage]);

  // 🔢 Get total post count
  useEffect(() => {
    axios
      .get("https://byte-forum-server.vercel.app/user-data-count/")
      .then((res) => {
        setPageCount(res.data.count || 0);
      })
      .catch((err) => {
        console.error("Error fetching count:", err);
        setPageCount(0);
      });
  }, [axios]);
  useEffect(() => {
    // if (user?.email) {
    axios
      .get("https://byte-forum-server.vercel.app/user-data")
      .then((response) => {
        setAllUsers(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setAllUsers([]);
      });
    // }
  }, [axios]);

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
              <th>User Name</th>
              <th>User Email</th>
              <th>Role</th>
              <th>Subscription Status</th>
              <th>Make Admin</th>
            </tr>
          </thead>
          <tbody>
            {allUsers.map((allUser) => (
              <ManageUsersTable
                key={allUser._id}
                allUser={allUser}
              ></ManageUsersTable>
            ))}
          </tbody>
        </table>
      </div>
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
  );
};

export default ManageUsers;
