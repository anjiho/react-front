import { useInput } from "hook/customHook";
import React, { useRef } from "react";
import useBoardSearchStore from "store/useBoardSearchStore";
import {BoardSearchType} from "../enums/selectboxs";
import {enumToOptions} from "../../utils/commonUtils";

export const Search = () => {

    const { updateBoardSearch } = useBoardSearchStore();

    const searchTypeRef = useRef<HTMLSelectElement>(null);
    const searchValueRef = useRef<HTMLInputElement>(null);

    const value = useInput("");
    const type = useInput("");

    const search = () => {
        updateBoardSearch({
            type: type.value,
            value: value.value
        });
    };

    const handleEnter = (e: any) => {
        if (e.key === "Enter") {
            search();
        }
    };

    return (
        <div className="container my-3">
            <div className="row g-2">
                <div className="col-md-3">
                    <select name="type" className="form-select" ref={searchTypeRef} value={type.value} onChange={type.onChange}>
                    {
                        enumToOptions(BoardSearchType).map(o => (
                            <option value={o.value as string} key={o.value as string}>
                                {o.label}
                            </option>
                        ))               
                    }
                    </select>
                </div>
                <div className="col-md-6">
                    <input 
                        type="text" 
                        name="value" 
                        placeholder="검색어 입력" 
                        className="form-control" 
                        ref={searchValueRef} 
                        value={value.value} 
                        onChange={value.onChange}
                        onKeyDown={handleEnter}    
                    />
                </div>
                <div className="col-md-3 d-grid">
                    <button type="button" className="btn btn-primary" onClick={search}>검색</button>
                </div>
            </div>
        </div>
    );
};

export default Search;