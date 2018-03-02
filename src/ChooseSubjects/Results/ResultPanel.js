import React from 'react';
import LoadMoreButton from "./LoadMoreButton";
import Faculty from "../../components/Faculty/Faculty";

const ResultPanel = ({faculties, onLoadMore}) => {
    return(
        <div className="row filters search-faculties" style={{backgroundColor: '#fff'}}>
            <div className="col-md-offset-1 col-md-10" id="faculties" style={{paddingTop: 20}}>
                <Faculty />
                <Faculty />
                <Faculty />
                <Faculty />
                <Faculty />
                <Faculty />
                <Faculty />
            </div>
            <div className="col-md-offset-1 col-md-10">
                <LoadMoreButton onClick={onLoadMore} />
            </div>
        </div>
    );
};

export default ResultPanel;