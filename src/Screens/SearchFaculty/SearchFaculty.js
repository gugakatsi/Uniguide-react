import React, { Component } from 'react';
import './SearchFaculty.css';
import SearchHeader from "./Header/SearchHeader";
import SearchForm from "./SearchForm/SearchForm";

class SearchFaculty extends Component {
    render() {
        return(
            <div>
                <SearchHeader
                    hasResult={false}
                />
                <SearchForm

                />
            </div>
        )
    }
}

export default SearchFaculty;