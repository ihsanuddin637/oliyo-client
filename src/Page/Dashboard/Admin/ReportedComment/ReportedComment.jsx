import React, { useEffect, useState } from "react";
import ReportedCommentTable from "../../../ReportedCommentTable/ReportedCommentTable";
import useAxiosSecure from "../../../../Hooks/useAxiosSecure";
import axios from "axios";

const ReportedComment = () => {
  const [reportedComments, setReportedComments] = useState([]);
  const axiosSecure = useAxiosSecure();
  const [pageCount, setPageCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const numberOfPages = Math.ceil(pageCount / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()];

  useEffect(() => {
    axios
      .get(
        `https://byte-forum-server.vercel.app/reported-comment-pagination/?page=${currentPage}&limit=${itemsPerPage}`
      )
      .then((response) => {
        setReportedComments(response.data || []);
      })
      .catch((error) => {
        console.error("Error fetching post data:", error);
        setReportedComments([]);
      });
  }, [currentPage, itemsPerPage]);

  // 🔢 Get total post count
  useEffect(() => {
    axios
      .get("https://byte-forum-server.vercel.app/reported-comment-count/")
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
    axiosSecure
      .get("reported-comment")
      .then((response) => {
        setReportedComments(response.data || []);
        console.log(response);
      })
      .catch((error) => {
        console.error("Error fetching event data:", error);
        setReportedComments([]);
      });
    // }
  }, [axiosSecure]);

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
              <th>Comment Id</th>
              <th>Reported Comment</th>
              <th>Feedback</th>
              <th>Commenter Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reportedComments.map((reportedComment) => (
              <ReportedCommentTable
                key={reportedComment._id}
                reportedComments={reportedComments}
                setReportedComments={setReportedComments}
                reportedComment={reportedComment}
              ></ReportedCommentTable>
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

export default ReportedComment;
