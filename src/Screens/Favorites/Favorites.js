import React, {Component} from 'react';
import './Favorites.css';
import Faculty from "../../components/Faculty/Faculty";

class Favorites extends Component {
    render() {
        return(
            <div className="row search-faculties favorites-list">
                <div className="col-md-offset-1 col-md-10">
                    {
                        Object.keys(localStorage)
                            .filter((key) => key !== "SubjectForm" && key !== "Visited")
                            .filter((key) => key.length === 7)
                            .map((key, index) => {
                            return(
                                <div>
                                    <Faculty
                                        key={index}
                                        faculty={JSON.parse(localStorage.getItem(key))}
                                        isRemovable={true}
                                    />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        );
    }
}

export default Favorites;