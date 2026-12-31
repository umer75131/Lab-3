import React, { useState } from 'react';

const Toggle = () => {
    const [isVisible, setIsVisible] = useState(true);

    return (
        <div>
            <button onClick={() => setIsVisible(!isVisible)}>
                {isVisible ? 'Hide Text' : 'Show Text'}
            </button>
            {isVisible && <p>This text is shown and hidden with the useState hook.</p>}
        </div>
    );
}

export default Toggle;
