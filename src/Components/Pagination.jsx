import "./Pagination.css";

const Pagination = ({ currentPage, totalPages, onPrev, onNext, handlePostPerPageChange, postsPerPage }) => {
    return(
        <>
        <div className="Pagenation-container">
            <select onChange={(e) => handlePostPerPageChange(e.target.value)} value={postsPerPage}>
                <option value={"5"}>5</option>
                <option value={"10"}>10</option>
                <option value={"25"}>25</option>
                <option value={"50"}>50</option>
                <option value={"100"}>100</option>
            </select>
            <button className="pagination-btn next"
            onClick={onPrev}
            disabled={currentPage == 1}>
                PREV
            </button>
            <span className="pagination-info">
                {currentPage} of {totalPages}
            </span>
           <button className="pagination-btn next"
            onClick={onNext}
            disabled={currentPage === totalPages}>
                NEXT
            </button>
        </div>
        </>
    );
};

export default Pagination;