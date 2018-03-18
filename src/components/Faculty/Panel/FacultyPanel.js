import React, {Component} from 'react';
import './FacultyPanel.css';
import FabButton from "../FabButton/FabButton";
import MainDetails from "../MainDetails/MainDetails";
import {Collapse} from "react-bootstrap";

class FacultyPanel extends Component {
    state = {
        isFavorite: false,
        display: 'block',
    };

    onFavoriteClick = (faculty, isRemovable) => {
        if (this.isFavorite(faculty.Programa)) {
            localStorage.removeItem(faculty.Programa);
            this.setState({
                isFavorite: false,
                display: isRemovable ? 'none' : 'block',
            });
        } else {
            localStorage.setItem(faculty.Programa, JSON.stringify(faculty));
            this.setState({isFavorite: true});
        }
    };

    isFavorite = (facultyId) => {
        return localStorage.getItem(facultyId) !== null;
    };

    render() {
        const {faculty, onArrowClick, detailsVisible, isRemovable} = this.props;
        return(
            <div id="facultyItem" style={{display: this.state.display}}>
                <div className="row search-faculty" style={{backgroundColor: '#fff'}}>
                    <div className="col-md-2 col-xs-3 col-sm-1">
                        <img
                            src={
                                require(`../../../assets/images/universities/${faculty.uni_logo}`)
                            }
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
                            onClick={() => {this.onFavoriteClick(faculty, isRemovable)}}
                            color={"#21C8FF"}
                            size={10}
                            Icon={this.isFavorite(faculty.Programa) ? "favorite" : "favorite_border"}
                        />
                        <FabButton
                            onClick={() => { onArrowClick(detailsVisible) }}
                            color={detailsVisible ? 'red' : "#21C8FF"}
                            size={detailsVisible ? 13: 17}
                            Icon={detailsVisible ? "close" : "keyboard_arrow_down"}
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
    }
}

export default FacultyPanel;