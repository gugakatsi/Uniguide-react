import React from 'react';
import SubjectItem from "./SubjectItem";
import './SubjectItem.css';

const Subjects = () => {
    return(
        <div className="col-md-4 details-right" style={{marginLeft: 0}}>
            <p className="search-detail-faculty" style={headerStyle}>
                საგნების პრიორიტეტები
            </p>
            <div className="priority-list">
                <SubjectItem />
                <SubjectItem />
                <SubjectItem />
                <SubjectItem />
            </div>
        </div>
    );
};

const headerStyle = {
    //marginTop: 20,
    color: '#00c0ff',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'AsGramatikaGeoMtavruli1',
};

export default Subjects;