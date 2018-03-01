import React from 'react';
import LoadMoreButton from "./LoadMoreButton";
import FacultyPanel from "../../components/Faculty/Panel/FacultyPanel";

const ResultPanel = ({faculties, onLoadMore}) => {
    return(
        <div className="row filters search-faculties">
            <div className="col-md-offset-1 col-md-10" id="faculties" style={{paddingTop: 20}}>
                <FacultyPanel />
                <FacultyPanel />
            </div>
            <div className="col-md-offset-1 col-md-10">
                <LoadMoreButton onClick={onLoadMore} />
            </div>
        </div>
    );
};

export default ResultPanel;