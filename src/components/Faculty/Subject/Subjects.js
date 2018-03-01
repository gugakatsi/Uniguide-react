import React from 'react';
import SubjectItem from "./SubjectItem";

const Subjects = () => {
    return(
        <div className="col-md-4 details-right">
            <p className="search-detail-faculty">საგნების პრიორიტეტები</p>
            <div className="priority-list">
                <SubjectItem />
            </div>
        </div>
    );
};

export default Subjects;