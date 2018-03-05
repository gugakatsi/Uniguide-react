import React from 'react';
import './FacultyPanel.css';
import FabButton from "../FabButton/FabButton";
import MainDetails from "../MainDetails/MainDetails";
import {Collapse} from "react-bootstrap";

const FacultyPanel = ({faculty, onFavoriteClick, onArrowClick, detailsVisible}) => {
    return(
        <div id="facultyItem">
            <div className="row search-faculty">
                <div className="col-md-2 col-xs-3 col-sm-1">
                    <img
                        src="https://test-uniguide.herokuapp.com/images/tsu.png"
                        id="logo"
                        style={{
                            width: 40,
                            marginTop: 5,
                            marginLeft: 10,
                        }}
                    />
                </div>
                <div className="col-md-4 col-xs-9 col-sm-4 faculty-name-container-margin">
                    <p className="search-faculty-name" id="universityName">{faculty.Universiteti}</p>
                </div>
                <div className="col-md-3 col-xs-12 col-sm-4">
                    <p className="search-faculty-field">ფაკულტეტი</p>
                    <p className="search-faculty-title" id="faculty">{faculty.Fakulteti}</p>
                </div>

                <div className="col-md-2 col-xs-6 col-sm-2" style={{marginRight: 10}}>
                    <p className="search-faculty-field">პროგრამა</p>
                    <p className="search-faculty-title" id="Code">#{faculty.Programa}</p>
                </div>

                <div className={"faculty-buttons"}>
                    <FabButton
                        onClick={() => { onFavoriteClick(faculty.Programa) }}
                        color={"#21C8FF"}
                        Icon={"glyphicon glyphicon-heart-empty"}
                    />
                    <FabButton
                        onClick={() => { onArrowClick(detailsVisible) }}
                        color={"#21C8FF"}
                        Icon={"glyphicon-menu-down"}
                    />
                </div>

                <Collapse in={detailsVisible} timeout={500} appear={true}>
                    <div>
                        <MainDetails
                            faculty={faculty}
                        />
                    </div>
                </Collapse>
            </div>
        </div>
    )
};

export default FacultyPanel;