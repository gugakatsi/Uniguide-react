import React, { Component } from 'react';
import './ChooseSubjects.css';
import SubjectForm from "../components/SubjectForm/SubjectForm";
import ErrorModal from "../components/modal/ErrorModal";
import Header from "./Header/Header";
import MainPanel from "./MainPanel";
import ResultPanel from "./Results/ResultPanel";

class ChooseSubjects extends Component {
    state = {
        url: '',
        dataIndex: 0,
        loading: false,
        error: false,
        hasResult: false,
        faculties: [],
    };

    onLoadMore = (index) => {
        this.setState({
            dataIndex: index + 10,
        });
    };

    onSuccess = (formData) => {
        this.setState({
            url: this.generateUrl(formData),
            hasResult: true,
        })
    };

    generateUrl = (data) => {
        const {
            ucxoEna,
            archevitiValue,
            damatebitiValue,
            swavlebisEna,
            universiteti,
            adgilebi,
            adgilmdebareoba,
            gadasaxadi,
        } = data;

        const apiPrefix = archevitiValue === '' && universiteti !== '' ? 'universities' : 'faculties';
        const facultiesUrl = `http://api-uniguide.herokuapp.com/v1/${apiPrefix}?` +
            `sagani4=${archevitiValue}&sagani5=${damatebitiValue}&gadasaxadi=${gadasaxadi}&`+
            `adgilebi=${adgilebi}&adgilmdebareoba=${adgilmdebareoba}&swavlebis_ena=${swavlebisEna}&`+
            `university=${universiteti}`;

        alert(facultiesUrl);

        return facultiesUrl;
    };

    displayPanelContent = () => {
        if (this.state.hasResult) {
            return(
                <ResultPanel
                    url={this.state.url}
                    index={this.state.dataIndex}
                    onLoadMore={this.onLoadMore}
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