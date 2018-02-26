import React, { Component } from 'react';
import './ChooseSubjects.css'
import SubjectForm from "../components/SubjectForm/SubjectForm";

class ChooseSubjects extends Component {
    render() {
        return(
            <div>
                <div className="container header">
                    <div className="row">
                        <div className="col-md-12">
                            <h1><b>მოძებნე სასურველი უნივერსიტეტი</b></h1>
                            <p><b>ფაკულტეტის მოხერხებული ფილტრები</b></p>
                        </div>
                    </div>
                </div>
                <SubjectForm />
            </div>
        );
    }
}

export default ChooseSubjects;