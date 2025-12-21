import React from "react";
import { usePagination } from "../../hook/usePagination";
import usePaginationStore from "store/usePagingStore";

export const Pagination = () => {

    const { totalCount, currentPage, pageSize, setCurrentPage } = usePaginationStore();

    const paginationRange = usePagination({ totalCount, currentPage, pageSize });

    if (currentPage === 0 || paginationRange.length < 2) return null;

    return (
            <div className="container my-4">
                <ul className="pagination justify-content-center">

                    {paginationRange.map((page, idx) => {
                        if (page === "...") {
                            return (
                                <li key={idx} className="page-item disabled">
                                    <span className="page-link">…</span>
                                </li>
                            );
                        }

                        return (
                            <li
                                key={idx}
                                className={`page-item ${page === currentPage ? "active" : ""}`}
                                onClick={() => setCurrentPage(page as number)}
                            >
                                <button className="page-link">
                                    {page}
                                </button>
                            </li>
                        );
                    })}
                </ul>
            </div>
    );
};

export default Pagination;