import React, { Component } from 'react';
import './ChooseSubjects.css';
import SubjectForm from "../components/SubjectForm/SubjectForm";
import ErrorModal from "../components/modal/ErrorModal";

class ChooseSubjects extends Component {
    state = {
        error: false,
    };

    showFormError = () => {
        this.setState({
            error: true,
        });
    };

    hideError = () => {
        this.setState({
            error: false,
        });
    };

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
                <SubjectForm onError={this.showFormError} />
                {/* modals */}
                <ErrorModal
                    visible={this.state.error}
                    onClose={this.hideError}
                    problemTitle={"დაფიქსირდა შეცდომა"}
                    problemContent={"აირჩიეთ არჩევითი საგანი ან უნივერსიტეტი"}
                />
            </div>
        );
    }
}

export default ChooseSubjects;