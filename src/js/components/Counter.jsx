import React from "react";


function Counter (){
    
    return(
        <div className="w-75 ms-auto me-5 row">
            <div className="icon col-2 me-4">
                <i class="bi bi-stopwatch text-white"></i>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="hours2">0</span>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="hours1">0</span>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="minutes2">0</span>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="minutes1">0</span>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="seconds2">0</span>
            </div>
            <div className="numbers col-2 me-4">
                <span className="text-white" id="seconds1">0</span>
            </div>
        </div>
    );
}

export default Counter;