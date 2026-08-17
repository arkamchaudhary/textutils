import React, { useState, useEffect } from 'react';

export default function About() { 

    // ==========================================
    // 1. TITLE CHANGE (useEffect Hook)
    // ==========================================
    // Yeh component screen par load hote hi browser ka tab title change kar dega
    useEffect(() => {
        document.title = "TextUtils - About";
    }, []);

    // ==========================================
    // 2. STATES DECLARATION (Theme & Button Text)
    // ==========================================
    // myStyle: Component ke background aur text ka color control karta hai (Light/Dark mode)
    const [myStyle, setMyStyle] = useState({
        color: 'black',
        backgroundColor: 'white'
    })

    // btntext: Button ke andar likhe text ko track karne ke liye state
    const [btntext, setBtntext] = useState("Enable Dark Mode")

    // ==========================================
    // 3. TOGGLE STYLE FUNCTION (Theme Switcher)
    // ==========================================
    // Yeh function button click hone par Light se Dark aur Dark se Light mode me switch karega
    const togglestyle = () => {
        if (myStyle.color === 'black') {
            // Agar abhi black text (light mode) hai, toh dark mode enable kar do
            setMyStyle({
                color: 'white',
                backgroundColor: 'black',
                border: '1px solid white' // Dark mode me white border dene ke liye
            })
            setBtntext("Enable Light Mode")
        } else {
            // Agar abhi white text (dark mode) hai, toh wapas light mode enable kar do
            setMyStyle({
                color: 'black',
                backgroundColor: 'white',
                border: '1px solid black'
            })
            setBtntext("Enable Dark Mode")
        }
    }

    return (
        <div className='container p-3' style={myStyle}>
            <h2 className='my-3'>About Us</h2>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                            Accordion Item #1
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the first item’s accordion body.</strong> It is shown by default, until the collapse plugin adds the appropriate classes.
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            Accordion Item #2
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes.
                        </div>
                    </div>
                </div>
                <div className="accordion-item" style={myStyle}>
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" style={myStyle} data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            Accordion Item #3
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                            <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes.
                        </div>
                    </div>
                </div>
            </div>
            <div className='container my-3'>
                <button onClick={togglestyle} type="button" className="btn btn-primary">{btntext}</button>
            </div>
        </div>
    )
}