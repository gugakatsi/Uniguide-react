import React from 'react';
import FacultyDetails from "../Details/FacultyDetails";
import Subjects from "../Subject/Subjects";

const MainDetails = ({visible}) => {
    if (visible) {
        return(
            <div>
                <div className="col-md-12" style={border} />
                <FacultyDetails />
                <Subjects />
            </div>
        )
    } else {
        return null;
    }
};

const border = {
    marginTop: 10,
    marginBottom: 20,
    borderBottom: 1,
    borderBottomStyle: 'solid',
    borderBottomColor: '#e1e1e1',
};

export default MainDetails;