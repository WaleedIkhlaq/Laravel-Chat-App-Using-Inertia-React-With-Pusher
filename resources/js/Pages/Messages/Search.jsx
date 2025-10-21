import { CiSearch } from "react-icons/ci";
import { useEffect } from "react";

function Search () {
    
    const users = document.querySelectorAll ( ".online-user" );
    
    const handleSearch = ( e ) => {
        const search = e.target.value.toLowerCase ();
        console.log ( search );
        users.forEach ( ( user ) => {
            const name         = user.textContent.toLowerCase ();
            user.style.display = name.includes ( search ) ? "block" : "none";
        } );
    };
    
    return (
        <>
            <div className="d-block mb-5 mt-4">
                <h5 className="color-purple mb-2">
                    Online Users
                </h5>
                <div className="input-group mb-3">
                    <div className="input-group-prepend bg-transparent">
                        <span className="input-group-text h-100" id="search-field">
                            <CiSearch />
                        </span>
                    </div>
                    <input type="text" className="form-control" placeholder="Search" aria-label="Search"
                           aria-describedby="search-field" onKeyUp={ handleSearch } />
                </div>
            </div>
        </>
    )
}

export default Search
