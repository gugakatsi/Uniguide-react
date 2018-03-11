import React, { Component } from 'react';
import './SearchFaculty.css';
import SearchHeader from "./Header/SearchHeader";
import SearchForm from "./SearchForm/SearchForm";
import ErrorModal from "../../components/modal/ErrorModal";

const facultyIdError = "პროგრამის კოდი უნდა იყო 7 ნიშნა";
const facultyEmptyError = "მსგავსი კოდით ქულები არ მოიძებნა";

class SearchFaculty extends Component {
    state = {
        errorMessage: facultyIdError,
        errorVisible: false,
    };

    showIdError = () => {
        this.setState({
            errorMessage: facultyIdError,
            errorVisible: true,
        })
    };

    onErrorClose = () => {
        this.setState({
            errorVisible: false,
        })
    };

    render() {
        return(
            <div>
                <SearchHeader
                    hasResult={false}
                />
                <SearchForm
                    onError={this.showIdError}
                />
                <ErrorModal
                    visible={this.state.errorVisible}
                    onClose={this.onErrorClose}
                    problemTitle={"დაფიქსირდა შეცდომა"}
                    problemContent={"ფაკულტეტის კოდი უნდა იყოს 7 ნიშნა"}
                />
            </div>
        )
    }
}

export default SearchFaculty;