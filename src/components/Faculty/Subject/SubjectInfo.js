import React from 'react';
import SubjectInfoItem from "./SubjectInfoItem";
import './SubjectInfo.css';

const SubjectInfo = ({subjectInfo}) => {
    return(
        <div className="row clear-fix priority-details-info show_priority_item" style={{marginBottom: -10}}>
            <div className="col-md-6 col-xs-6 col-sm-6">
                <SubjectInfoItem
                    title={"კოეფიციენტი"}
                    subtitle={subjectInfo.Koeficienti}
                />
            </div>
            <div className="col-md-6 col-xs-6 col-sm-6">
                <SubjectInfoItem
                    title={"ქვოტა(ადგილი)"}
                    subtitle={subjectInfo.Qvota}
                />
            </div>
            <div className="col-md-6 col-xs-6 col-sm-6">
                <SubjectInfoItem
                    title={"ზღვარი"}
                    subtitle={subjectInfo.Zgvari}
                />
            </div>
            <div className="col-md-6 col-xs-6 col-sm-6">
                <SubjectInfoItem
                    title={"შეზღუდვა"}
                    subtitle={subjectInfo.Shezgudva}
                />
            </div>
        </div>
    );
};

export default SubjectInfo;