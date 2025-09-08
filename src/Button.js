import React, { useState } from "react";

function ButtonText(){
    const [seeText, setSeeText] = useState(false);

    const WhenClick = () => {
        setSeeText(true);
    }

    return (
        <div>
            <button onClick={WhenClick}>Haz clic</button>
            {seeText && <p>Este es el mensaje que sale al hacer click</p>}
        </div>
    );
}

export default ButtonText;