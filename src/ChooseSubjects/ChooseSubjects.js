import React, { Component } from 'react';
import './ChooseSubjects.css';
import SubjectForm from "../components/SubjectForm/SubjectForm";
import ErrorModal from "../components/modal/ErrorModal";
import Header from "./Header/Header";
import MainPanel from "./MainPanel";
import ResultPanel from "./Results/ResultPanel";

class ChooseSubjects extends Component {
    state = {
        loading: false,
        error: false,
        hasResult: false,
        faculties: [],
    };

    onSuccess = (formData) => {
        this.setState({
            hasResult: true,
        })
    };

    displayPanelContent = () => {
        if (this.state.hasResult) {
            return(
                <ResultPanel
                    faculties={this.state.faculties}
                />
            );
        } else {
            return(
                <SubjectForm
                    onError={this.showFormError}
                    onSuccess={this.onSuccess}
                />
            );
        }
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
                <Header
                    hasResult={this.state.hasResult}
                />
                <MainPanel hasResult={this.state.hasResult} clearForm={this.hideError}>
                    {this.displayPanelContent()}
                </MainPanel>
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