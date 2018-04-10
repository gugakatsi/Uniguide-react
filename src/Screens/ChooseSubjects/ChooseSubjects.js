import React, { Component } from 'react';
import ErrorModal from "../../components/modal/ErrorModal";
import Header from "./Header/Header";
import SubjectForm from "./SubjectForm/SubjectForm";
import MainPanel from "./MainPanel";
import ResultPanel from "./Results/ResultPanel";
import DownloadAppModal from "../../components/modal/DownloadAppModal/DownloadAppModal";

class ChooseSubjects extends Component {
    state = {
        url: '',
        countUrl: '',
        dataIndex: 0,
        loading: false,
        error: false,
        hasResult: false,
        formVisible: true,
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
            countUrl: this.generateUrl(formData, true),
            hasResult: true,
            formVisible: false,
        })
    };

    generateUrl = (data, count = false) => {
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

        let apiPrefix;
        if (count) {
            apiPrefix = 'count'
        } else {
            apiPrefix = archevitiValue === '' && universiteti !== '' ? 'universities' : 'faculties';
        }

        const url = `https://api-uniguide.herokuapp.com/v1/${apiPrefix}?` +
            `sagani4=${archevitiValue}&sagani5=${damatebitiValue}&gadasaxadi=${gadasaxadi}&`+
            `adgilebi=${adgilebi}&adgilmdebareoba=${adgilmdebareoba}&swavlebis_ena=${swavlebisEna}&`+
            `university=${universiteti}`;

        return url;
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
                    url={this.state.countUrl}
                />
                <MainPanel
                    hasResult={this.state.hasResult}
                    removeClick={() => {
                        this.setState({
                            hasResult: false,
                            formVisible: true,
                        })
                    }}
                    filterClick={() => {
                        this.setState(prevState => ({
                            formVisible: !prevState.formVisible,
                        }));
                    }}
                >
                    <SubjectForm
                        hasResult={this.state.hasResult}
                        visible={this.state.formVisible}
                        onError={this.showFormError}
                        onSuccess={this.onSuccess}
                    />
                    {
                        this.displayPanelContent()
                    }
                </MainPanel>
                {/* modals */}
                <DownloadAppModal/>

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