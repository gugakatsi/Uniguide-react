import React from 'react';
import Faculty from "../../components/Faculty/Faculty";

const Favorites = () => {
    return(
        <div className="row search-faculties" style={{paddingLeft: 30,paddingRight: 30, backgroundColor: 'transparent'}}>
            <div className="col-md-offset-1 col-md-10">
                {
                    Object.keys(localStorage).map((key, index) => {
                        return(
                            <div>
                                <Faculty
                                    key={index}
                                    faculty={JSON.parse(localStorage.getItem(key))}
                                />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    );
};

export default Favorites;