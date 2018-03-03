import React from 'react';
import FacultyDetails from "../Details/FacultyDetails";
import Subjects from "../Subject/Subjects";
import './MainDetails.css';

const MainDetails = ({visible}) => {
    if (visible) {
        return(
            <div>
                <div className="col-md-12 border-faculty" />
                <div className="clearfix faculty-card border-clearfix" />
                <FacultyDetails />
                <Subjects />
            </div>
        )
    } else {
        return null;
    }
};

export default MainDetails;