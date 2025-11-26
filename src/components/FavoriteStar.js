import React from "react";

const FavoriteStar = ( {toggleHandle, id, isFavorite} ) => {

    return (
        <div 
            onClick={toggleHandle}
            style={{
                position: "absolute",
                top: "10px",
                right: "12px",
                cursor: "pointer",
                fontSize: "1.6rem",
                color: isFavorite ? "#ffc107" : "#ccc",
                transition: "color 0.2s ease"
            }}
            data-favorite={isFavorite}
            data-id={id}
        >
            ★
        </div>
    )
}

export default FavoriteStar;