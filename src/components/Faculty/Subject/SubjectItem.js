import React from 'react';
import './SubjectItem.css';
import SubjectInfo from "./SubjectInfo";

const SubjectItem = ({index, title, subjectInfo}) => {
    return(
        <div className="priority-list-item">
            <span className="badge pull-left priority-badge" id="badge-counter">{index+1}</span>
            <span className="text-center list-title" id="priority-title">{title}</span>
            <button
                className="pull-right priority-details show_priority_button"
                value="1">
                <span className="glyphicon glyphicon-plus" style={{fontSize: 8}} />
            </button>
            <SubjectInfo
                subjectInfo={subjectInfo}
            />
        </div>
    );
};

export default SubjectItem;