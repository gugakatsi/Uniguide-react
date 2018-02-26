import React, { Component } from 'react';
import PropTypes from 'prop-types';
import './SubjectForm.css';
import DisabledPicker from "./DisabledPicker/DisabledPicker";
import Picker from "./Picker/Picker";
import TextInput from "./TextInput/TextInput";

class SubjectForm extends Component {
    render() {
        return(
            <form method="post" id="subject-form">
                <div className="container filter-space">
                    <div className="row filters border-filter-top">
                        <div className="col-md-offset-1 col-md-7 col-sm-6 col-xs-12">
                            <p className="filter-title">ძირითადი <b>ფილტრები</b></p>
                        </div>
                        <div className="col-md-3 col-sm-6 col-xs-12">
                            <a href="#" className="filter-trash" id="clear-button">
                                <span className="glyphicon glyphicon-trash" style={{marginRight:20}}/>
                                მონაცემების გასუფთავება
                            </a>
                        </div>
                    </div>
                    <div className="row filters clearfix main-filter">
                        <div className="col-md-offset-1 col-md-2">
                            <DisabledPicker title={"ქართული"} />
                        </div>
                        <div className="col-md-2">
                            <DisabledPicker title={"ზოგადი უნარები"} />
                        </div>
                        <div className="col-md-2">
                            <Picker placeholder={"უცხო ენა"} title={"აირჩიეთ უცხო ენა"} />
                        </div>
                        <div className="col-md-2">
                            <Picker placeholder={"არჩევითი"} title={"აირჩიეთ უცხო ენა"} />
                        </div>
                        <div className="col-md-2">
                            <Picker placeholder={"დამატებითი"} title={"აირჩიეთ უცხო ენა"} />
                        </div>
                    </div>
                    <div className="row filters clearfix white top-padding">
                        <div className="col-md-offset-1 col-md-10">
                            <p className="filter-title">დამატებითი <b>ფილტრები</b></p>
                        </div>
                    </div>
                    <div className="row filters clearfix white">
                        <div className="col-md-offset-1 col-md-2">
                            <Picker title={""} placeholder={"სწავლების ენა"}/>
                        </div>
                        <div className="col-md-2">
                            <Picker title={""} placeholder={"უნივერსიტეტი"}/>
                        </div>
                        <div className="col-md-2">
                            <TextInput placeholder={"მინ. ადგილები"}/>
                        </div>
                        <div className="col-md-2">
                            <Picker title={""} placeholder={"ადგილმდებარეობა"}/>
                        </div>
                        <div className="col-md-2">
                            <TextInput placeholder={"გადასახადი"}/>
                        </div>
                    </div>
                    {/* TODO */}
                    <div className="row filters clearfix white border-filter-bottom">
                        <div className="col-md-offset-6 col-md-5 col-xs-12 col-sm-12 filter-down">
                            <input type="submit" className="filter-submit" value="ძებნა" />
                        </div>
                    </div>
                </div>
            </form>
        );
    }
}

export default SubjectForm;