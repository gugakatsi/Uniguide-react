import React from 'react';
import BrowserRouter from "react-router-dom/es/BrowserRouter";
import Switch from "react-router-dom/es/Switch";
import Route from "react-router-dom/es/Route";
import ChooseSubjects from "../Screens/ChooseSubjects/ChooseSubjects";
import SearchFaculty from "../Screens/SearchFaculty/SearchFaculty";
import Navbar from "../components/Navbar/Navbar";
import Favorites from "../Screens/Favorites/Favorites";
import NotFound from "../Screens/NotFound";

const Router = () => {
    return(
        <BrowserRouter>
            <div>
                <Switch>
                    <Route exact path='/' component={ChooseSubjects} />
                    <Route path="/search" component={SearchFaculty} />
                    <Route path="/favorites" component={Favorites} />
                    <Route component={NotFound} />
                </ Switch>
            </div>
        </BrowserRouter>
    );
};

export default Router;
