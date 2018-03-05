import React from 'react';
import FacultyDetails from "../Details/FacultyDetails";
import Subjects from "../Subject/Subjects";
import './MainDetails.css';

const MainDetails = ({faculty, visible}) => {
    if (visible) {
        return(
            <div>
                <div className="col-md-12 border-faculty" />
                <div className="clearfix faculty-card border-clearfix" />
                <FacultyDetails
                    faculty={faculty}
                />
                <Subjects
                    subjects={faculty.Sagnebi}
                />
            </div>
        )
    } else {
        return null;
    }
};

export default MainDetails;