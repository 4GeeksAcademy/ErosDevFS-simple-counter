import React from "react";

const SecondsCounter = (props) => {
	

	return (
	
		<div className="container-fluid bg-black p-5">
			<div className="w-75 ms-auto me-5 row ">
				<div className="icon col-2 me-4">
                <i class="bi bi-stopwatch text-white"></i>
            	</div>
				<h1 className="numbers col-2 me-4">{props.centenasMil}</h1>
				<h1 className="numbers col-2 me-4">{props.decenasMil}</h1>
				<h1 className="numbers col-2 me-4">{props.unidadesMil}</h1>
				<h1 className="numbers col-2 me-4">{props.centenas}</h1>
				<h1 className="numbers col-2 me-4">{props.decenas}</h1>
				<h1 className="numbers col-2 me-4">{props.unidades}</h1></div>
			
		</div>
	
	);
};

export default SecondsCounter;