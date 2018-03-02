import React from 'react';
import './SubjectItem.css';

const SubjectItem = ({title}) => {
    return(
        <div className="priority-list-item">
            <span className="badge pull-left priority-badge" id="badge-counter">1</span>
            <span className="text-center list-title" id="priority-title">ქართული ენა და ლიტერატურა</span>
            <button
                className="pull-right priority-details show_priority_button" value="1">
                <span className="glyphicon glyphicon-plus" style={{fontSize: 8}}/>
            </button>
        </div>
    );
};

export default SubjectItem;